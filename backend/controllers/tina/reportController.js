import PDFDocument from 'pdfkit';
import SalaryRecord from "../models/SalaryRecord.js";
import SupplierTransaction from "../models/SupplierTransaction.js";
import Payment from "../models/Payment.js";
import Loan from "../models/Loan.js";

// This is the updated PDF generator for the Profit & Loss statement
const generateProfitLossPDF = (res, title, month, year, data) => {
    const doc = new PDFDocument({ size: 'A4', margin: 50 });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=profit-loss-${month}-${year}.pdf`);
    doc.pipe(res);

    // === HEADER ===
    let yCursor = 50;
    doc.font('Times-Bold').fontSize(20).fillColor('#111827').text('FASHION', 50, yCursor, { characterSpacing: 3, continued: true });
    doc.font('Helvetica-Bold').fontSize(20).fillColor('#1E40AF').text('Studio', { characterSpacing: 0 });
    doc.font('Helvetica').fontSize(9).fillColor('#374151').text('123 Style Avenue, Design District, 54321', 50, yCursor + 5, { align: 'right' }).text('contact@fashionstudio.com', 50, yCursor + 18, { align: 'right' });
    yCursor = 120;

    // === DOCUMENT TITLE ===
    doc.font('Helvetica-Bold').fontSize(16).fillColor('#111827').text(title, 50, yCursor, { align: 'center' });
    yCursor += 25;
    doc.font('Helvetica').fontSize(11).fillColor('#6B7280').text(`For the Period Ending ${new Date(year, month, 0).toLocaleDateString()}`, 50, yCursor, { align: 'center' });
    yCursor += 40; // Original spacing

    // === TABLE GENERATION LOGIC ===
    const table = {
        headers: ['Particulars', 'Amount (LKR)'],
        rows: [],
        colWidths: [350, 150],
        startX: 50,
        startY: yCursor,
        rowHeight: 25, // Back to original compact height
        padding: 5     // Back to original compact padding
    };

    // Populate table rows from data
    table.rows.push(['Revenue', '']);
    table.rows.push([`   Total Sales Revenue`, data.totalRevenue.toFixed(2)]);
    table.rows.push(['', '']); // Spacer
    table.rows.push(['Less: Cost of Goods Sold (COGS)', '']);
    table.rows.push([`   Supplier and Material Costs`, `(${data.totalCOGS.toFixed(2)})`]);
    table.rows.push(['Gross Profit', data.grossProfit.toFixed(2)]);
    table.rows.push(['', '']); // Spacer
    table.rows.push(['Less: Operating Expenses', '']);
    table.rows.push([`   Salaries and Employee Wages`, `(${data.totalOpExpenses.toFixed(2)})`]);
    table.rows.push(['Net Profit', data.netProfit.toFixed(2)]);


    const drawTableRow = (row, y, isHeader = false, isTotal = false, isCategory = false) => {
        const rowX = table.startX;
        // <<<<<<<<<<< LOGIC FOR BLUE HEADER LINE REMAINS >>>>>>>>>>>>>
        const lineColor = isHeader ? '#1E40AF' : '#111827'; 

        doc.rect(rowX, y, table.colWidths.reduce((a, b) => a + b), table.rowHeight)
           .strokeColor(lineColor)
           .stroke();

        let currentX = rowX;
        row.forEach((cell, i) => {
            const colWidth = table.colWidths[i];
            doc.font(isHeader || isTotal || isCategory ? 'Helvetica-Bold' : 'Helvetica').fontSize(isHeader ? 11 : 10);

            if (i > 0) {
                 doc.moveTo(currentX, y)
                    .lineTo(currentX, y + table.rowHeight)
                    .strokeColor(lineColor)
                    .stroke();
            }
            
            const textColor = isTotal || isHeader ? '#1E40AF' : '#111827';

            // Using original hardcoded padding for text placement
            doc.fillColor(textColor).text(cell, currentX + table.padding, y + 7, {
                width: colWidth - (table.padding * 2),
                align: i === 1 ? 'right' : 'left'
            });
            currentX += colWidth;
        });
    };

    // Draw Header
    drawTableRow(table.headers, table.startY, true, false, false);
    yCursor = table.startY + table.rowHeight;

    // Draw Rows
    table.rows.forEach(row => {
        const isTotalRow = ['Gross Profit', 'Net Profit'].includes(row[0]);
        const isCategoryRow = ['Revenue', 'Less: Cost of Goods Sold (COGS)', 'Less: Operating Expenses'].includes(row[0]);
        drawTableRow(row, yCursor, false, isTotalRow, isCategoryRow);
        yCursor += table.rowHeight;
    });


    // === FOOTER ===
    const pageHeight = doc.page.height;
    doc.font('Helvetica-Oblique').fontSize(8).fillColor('#6B7280').text(`Generated on: ${new Date().toLocaleDateString()}`, 50, pageHeight - 60, { align: 'center' });
    doc.font('Helvetica').fontSize(8).fillColor('#6B7280').text('This is a computer-generated document.', 50, pageHeight - 50, { align: 'center' });

    doc.end();
};

// This function remains unchanged
const generateBalanceSheetPDF = (res, title, month, year, assets, liabilities, equity) => {
    const doc = new PDFDocument({ size: 'A4', margin: 50 });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=balance-sheet-${month}-${year}.pdf`);
    doc.pipe(res);

    let yCursor = 50;

    // === HEADER (Same as before) ===
    doc.font('Times-Bold').fontSize(20).fillColor('#111827').text('FASHION', 50, yCursor, { characterSpacing: 3, continued: true });
    doc.font('Helvetica-Bold').fontSize(20).fillColor('#1E40AF').text('Studio', { characterSpacing: 0 });
    doc.font('Helvetica').fontSize(9).fillColor('#374151').text('123 Style Avenue, Design District, 54321', 50, yCursor + 5, { align: 'right' }).text('contact@fashionstudio.com', 50, yCursor + 18, { align: 'right' });
    yCursor = 100;

    // === DOCUMENT TITLE (Same as before) ===
    doc.font('Helvetica-Bold').fontSize(16).fillColor('#111827').text(title, 50, yCursor, { align: 'center' });
    yCursor += 25;
    doc.font('Helvetica').fontSize(11).fillColor('#6B7280').text(`For the Period Ending ${new Date(year, month, 0).toLocaleDateString()}`, 50, yCursor, { align: 'center' });
    yCursor += 30; // A bit more space before columns start

    // === TWO-COLUMN LAYOUT ===
    const leftX = 50;
    const rightX = 320;
    const colWidth = 230;
    let yLeft = yCursor;
    let yRight = yCursor;

    // --- LEFT COLUMN: ASSETS ---
    doc.font('Helvetica-Bold').fontSize(13).fillColor('#1E40AF').text('ASSETS', leftX, yLeft);
    yLeft += 22;

    // Current Assets
    doc.font('Helvetica-Bold').fontSize(11).fillColor('#111827').text(assets.current.title, leftX, yLeft);
    yLeft += 18;
    assets.current.items.forEach(item => {
        doc.font('Helvetica').fontSize(11).fillColor('#111827').text(item.label, leftX + 10, yLeft, { width: colWidth - 90 });
        doc.font('Helvetica').fontSize(11).fillColor('#111827').text(`LKR ${item.amount.toFixed(2)}`, leftX, yLeft, { width: colWidth, align: 'right' });
        yLeft += 18;
    });

    yLeft += 8;
    doc.moveTo(leftX, yLeft).lineTo(leftX + colWidth, yLeft).lineWidth(0.5).strokeColor('#9CA3AF').stroke();
    yLeft += 12;

    // Non-Current Assets
    doc.font('Helvetica-Bold').fontSize(11).fillColor('#111827').text(assets.nonCurrent.title, leftX, yLeft);
    yLeft += 18;
    assets.nonCurrent.items.forEach(item => {
        doc.font('Helvetica').fontSize(11).fillColor('#111827').text(item.label, leftX + 10, yLeft, { width: colWidth - 90 });
        doc.font('Helvetica').fontSize(11).fillColor('#111827').text(`LKR ${item.amount.toFixed(2)}`, leftX, yLeft, { width: colWidth, align: 'right' });
        yLeft += 18;
    });

    yLeft += 5;
    doc.moveTo(leftX, yLeft).lineTo(leftX + colWidth, yLeft).lineWidth(0.5).strokeColor('#374151').stroke();
    yLeft += 10;
    doc.font('Helvetica-Bold').fontSize(11).fillColor('#111827').text(assets.total.label, leftX, yLeft);
    doc.font('Helvetica-Bold').fontSize(11).fillColor('#111827').text(`LKR ${assets.total.amount.toFixed(2)}`, leftX, yLeft, { width: colWidth, align: 'right' });

    // --- RIGHT COLUMN: LIABILITIES & EQUITY ---

    doc.font('Helvetica-Bold').fontSize(13).fillColor('#1E40AF').text(liabilities.title, rightX, yRight);
    yRight += 22;
    liabilities.items.forEach(item => {
        doc.font('Helvetica').fontSize(11).fillColor('#111827').text(item.label, rightX, yRight, { width: colWidth - 80 });
        doc.font('Helvetica').fontSize(11).fillColor('#111827').text(`LKR ${item.amount.toFixed(2)}`, rightX, yRight, { width: colWidth, align: 'right' });
        yRight += 18;
    });
    yRight += 5;
    doc.moveTo(rightX, yRight).lineTo(rightX + colWidth, yRight).lineWidth(0.5).strokeColor('#374151').stroke();
    yRight += 10;
    doc.font('Helvetica-Bold').fontSize(11).fillColor('#111827').text(liabilities.total.label, rightX, yRight);
    doc.font('Helvetica-Bold').fontSize(11).fillColor('#111827').text(`LKR ${liabilities.total.amount.toFixed(2)}`, rightX, yRight, { width: colWidth, align: 'right' });
    yRight += 25; // Space between Liabilities and Equity

    // Equity
    doc.font('Helvetica-Bold').fontSize(13).fillColor('#1E40AF').text(equity.title, rightX, yRight);
    yRight += 22;
    equity.items.forEach(item => {
        doc.font('Helvetica').fontSize(11).fillColor('#111827').text(item.label, rightX, yRight, { width: colWidth - 80 });
        doc.font('Helvetica').fontSize(11).fillColor('#111827').text(`LKR ${item.amount.toFixed(2)}`, rightX, yRight, { width: colWidth, align: 'right' });
        yRight += 18;
    });
    yRight += 5;
    doc.moveTo(rightX, yRight).lineTo(rightX + colWidth, yRight).lineWidth(0.5).strokeColor('#374151').stroke();
    yRight += 10;
    doc.font('Helvetica-Bold').fontSize(11).fillColor('#111827').text(equity.total.label, rightX, yRight);
    doc.font('Helvetica-Bold').fontSize(11).fillColor('#111827').text(`LKR ${equity.total.amount.toFixed(2)}`, rightX, yRight, { width: colWidth, align: 'right' });
    yRight += 25;

    // Total Liabilities & Equity
    const totalLiabilitiesAndEquity = liabilities.total.amount + equity.total.amount;
    doc.font('Helvetica-Bold').fontSize(11).fillColor('#111827').text('Total Liabilities and Equity', rightX, yRight);
    doc.font('Helvetica-Bold').fontSize(11).fillColor('#111827').text(`LKR ${totalLiabilitiesAndEquity.toFixed(2)}`, rightX, yRight, { width: colWidth, align: 'right' });


    // === FOOTER (Same as before) ===
    const pageHeight = doc.page.height;
    doc.font('Helvetica-Oblique').fontSize(8).fillColor('#6B7280').text(`Generated on: ${new Date().toLocaleDateString()}`, 50, pageHeight - 60, { align: 'center' });
    doc.font('Helvetica').fontSize(8).fillColor('#6B7280').text('This is a computer-generated document.', 50, pageHeight - 50, { align: 'center' });
    doc.end();
};

// This function remains unchanged
export const generateBalanceSheet = async (req, res) => {
    try {
        const { month, year } = req.query;
        const endDate = new Date(year, month, 0);

        // --- Data Fetching ---
        const totalRevenue = await Payment.aggregate([{ $match: { createdAt: { $lte: endDate } } }, { $group: { _id: null, total: { $sum: "$final_amount" } } }]);
        const paidSalaries = await SalaryRecord.aggregate([{ $match: { payment_status: "paid", updatedAt: { $lte: endDate } } }, { $group: { _id: null, total: { $sum: "$net_salary" } } }]);
        const paidSupplierTransactions = await SupplierTransaction.aggregate([{ $match: { paid_status: "Paid", paid_date: { $lte: endDate } } }, { $group: { _id: null, total: { $sum: "$total_amount" } } }]);
        
        const cashBank = (totalRevenue[0]?.total || 0) - ((paidSalaries[0]?.total || 0) + (paidSupplierTransactions[0]?.total || 0));

        const loansPayable = await Loan.aggregate([{ $match: { status: "active" } }, { $group: { _id: null, total: { $sum: "$remaining" } } }]);
        const accountsPayable = await SupplierTransaction.aggregate([{ $match: { paid_status: "Not Paid" } }, { $group: { _id: null, total: { $sum: "$total_amount" } } }]);
        const salariesPayable = await SalaryRecord.aggregate([{ $match: { payment_status: "pending" } }, { $group: { _id: null, total: { $sum: "$net_salary" } } }]);
        const totalLiabilities = (loansPayable[0]?.total || 0) + (accountsPayable[0]?.total || 0) + (salariesPayable[0]?.total || 0);
        
        // --- Hardcoded Non-Current Assets ---
        const nonCurrentAssets = {
            equipment: 150000.00 // Example value for equipment
        };
        
        const totalNonCurrentAssets = Object.values(nonCurrentAssets).reduce((acc, val) => acc + val, 0);
        const totalAssets = cashBank + totalNonCurrentAssets;

        const retainedEarnings = totalAssets - totalLiabilities;
        
        // --- Prepare data objects for the PDF ---
        const assetsData = {
            current: {
                title: 'Current Assets',
                items: [{ label: 'Cash and Cash Equivalents (Bank)', amount: cashBank }],
            },
            nonCurrent: {
                title: 'Non-Current Assets',
                items: [{ label: 'Equipment (Computers, etc.)', amount: nonCurrentAssets.equipment }],
            },
            total: { label: 'Total Assets', amount: totalAssets }
        };

        const liabilitiesData = {
            title: 'LIABILITIES',
            items: [
                { label: 'Loans Payable', amount: loansPayable[0]?.total || 0 },
                { label: 'Accounts Payable (Suppliers)', amount: accountsPayable[0]?.total || 0 },
                { label: 'Salaries Payable', amount: salariesPayable[0]?.total || 0 }
            ],
            total: { label: 'Total Liabilities', amount: totalLiabilities }
        };

        const equityData = {
            title: 'EQUITY',
            items: [{ label: 'Retained Earnings', amount: retainedEarnings }],
            total: { label: 'Total Equity', amount: retainedEarnings }
        };
        
        // --- Call the specialized PDF generator ---
        generateBalanceSheetPDF(res, 'Balance Sheet', month, year, assetsData, liabilitiesData, equityData);

    } catch (error) {
        console.error("Error generating balance sheet:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

// This function remains unchanged
export const generateProfitLossStatement = async (req, res) => {
    try {
        const { month, year } = req.query;
        const startDate = new Date(`${year}-${month}-01`);
        const endDate = new Date(year, month, 0);

        const revenue = await Payment.aggregate([{ $match: { createdAt: { $gte: startDate, $lte: endDate } } }, { $group: { _id: null, total: { $sum: "$final_amount" } } }]);
        const cogs = await SupplierTransaction.aggregate([{ $match: { paid_status: "Paid", paid_date: { $gte: startDate, $lte: endDate } } }, { $group: { _id: null, total: { $sum: "$total_amount" } } }]);
        const operatingExpenses = await SalaryRecord.aggregate([{ $match: { payment_status: "paid", updatedAt: { $gte: startDate, $lte: endDate } } }, { $group: { _id: null, total: { $sum: "$net_salary" } } }]);

        const reportData = {
            totalRevenue: revenue[0]?.total || 0,
            totalCOGS: cogs[0]?.total || 0,
            totalOpExpenses: operatingExpenses[0]?.total || 0,
        };
        
        reportData.grossProfit = reportData.totalRevenue - reportData.totalCOGS;
        reportData.netProfit = reportData.grossProfit - reportData.totalOpExpenses;

        generateProfitLossPDF(res, 'Profit & Loss Statement', month, year, reportData);
    } catch (error) {
        console.error("Error generating P&L statement:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};