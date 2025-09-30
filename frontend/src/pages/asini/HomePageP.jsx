import { useState, useEffect } from "react";
import api from "../lib/axios";
import HeaderP from "../components/HeaderP"; 
import FooterP from "../components/FooterP"; 
import RateLimitedUI from "../components/RateLimitedUI";
import toast from "react-hot-toast"
import NotesNotFound from "../components/NotesNotFound";
import NoteCard2 from "../components/NoteCard2";
import { Link } from "react-router-dom";
import { File, Menu } from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";



const HomePage = () => {
  const [israteLimited,setIsRateLimited]=useState(false);
  const [products,setProducts] = useState([]);
  const [loading,setLoading] = useState(true);
  const [search, setSearch] = useState("");
 const productsToDisplay = search.trim()
  ? products.filter((n) =>
      (n.title ?? "").toLowerCase().includes(search.toLowerCase()) ||
      (n.brand ?? "").toLowerCase().includes(search.toLowerCase()) ||
      (n.category ?? "").toLowerCase().includes(search.toLowerCase())
    )
  : products;

  // ---------- ADD THIS ----------
// Filtered products specifically for PDF export
const productsForPDF = search.trim()
  ? products.filter((n) =>
      (n.title ?? "").toLowerCase().includes(search.toLowerCase()) ||
      (n.brand ?? "").toLowerCase().includes(search.toLowerCase()) ||
      (n.category ?? "").toLowerCase().includes(search.toLowerCase())
    )
  : products;




  useEffect(() =>{
    const fetchProducts = async () => {

      try{
       const res= await api.get("/products");
    
       console.log(res.data)
       setProducts(res.data)
       setIsRateLimited(false)
      } catch(error){
       console.log("Error fetching products");
       console.log(error);
       if(error.response?.status === 429){
        setIsRateLimited(true)
       }
       else{
       toast.error("Failed to load products");

        
      }
      }
      finally{
        setLoading(false)
      }
      
    }
    fetchProducts();
  },[])
  // ---------- paste this after your useEffect and before return ----------
// REPLACE your old handleDownloadPDF with this function
const handleDownloadPDF = () => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  // ---------- HEADER (top-left, reduced gap) ----------
  const startX = 20; // left margin
  let currentY = 20; // starting y position
  const lineGap = 4; // reduced gap between lines

  // FASHION (bold black) + Studio (blue)
  doc.setFont("helvetica", "bold");
  doc.setFontSize(26);
  doc.setTextColor(0, 0, 0); // black
  doc.text("FASHION", startX, currentY);

  doc.setTextColor(0, 0, 255); // blue
  doc.text("Studio", startX + doc.getTextWidth("FASHION") + 5, currentY);

  currentY += lineGap * 1; // smaller gap below header

  // Address & contact info
  const gray600 = [100, 100, 100]; // gray color
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(...gray600);

  doc.text("123 Galle Road, Colombo 03, Sri Lanka", startX, currentY);
  currentY += lineGap;
  doc.text("Phone: +94 11 234 5678 | Email: support@fashionstudio.com", startX, currentY);
  currentY += lineGap;
  doc.text("Website: www.fashionstudio.com | Hotline: 1999 (24/7)", startX, currentY);

  // Separator
     // Separator line
// Separator line right below header
const black = [0, 0, 0];
doc.setDrawColor(...black);
doc.setLineWidth(1);
doc.line(startX, currentY + 4, pageWidth - startX, currentY + 4); // dynamic position
currentY += 8; // add some gap below the line



  // ---------- PDF TITLE ----------
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(0, 0, 0);
  doc.text("Product Report", pageWidth / 2, currentY + lineGap * 3, { align: "center" });

  // ---------- TABLE ----------
  const tableColumn = ["Title", "Brand", "Category", "Reorder Level", "Price", "Discount"];
  const sourceProducts = Array.isArray(productsForPDF) ? productsForPDF : [];
  const tableRows = sourceProducts.map((p) => [
    p.title ?? "",
    p.brand ?? "",
    p.category ?? "",
    p.reorderLevel ?? 0,
    p.price ?? 0,
    p.discount ?? 0
  ]);

autoTable(doc, {
  head: [tableColumn],
  body: tableRows,
  startY: currentY + lineGap * 6,
  styles: { fontSize: 9, cellPadding: 3, halign: 'center' },
  columnStyles: {
    0: { cellWidth: 50 },
    1: { cellWidth: 35 },
    2: { cellWidth: 35 },
    3: { cellWidth: 30 },
    4: { cellWidth: 25 },
    5: { cellWidth: 25 }
  },
  headStyles: { fillColor: [41, 98, 255] },
  bodyStyles: { minCellHeight: 6 },
  margin: { left: (pageWidth - (50+35+35+30+25+25)) / 2 } // center the table horizontally
});


  // ---------- FOOTER ----------
// ---------- FOOTER ----------
const gray600Footer = [100, 100, 100];
doc.setFont("helvetica", "normal");
doc.setFontSize(10);
doc.setTextColor(...gray600Footer);

const footerYStart = pageHeight - 40;

// ---------- Separator line above footer ----------
doc.setDrawColor(0, 0, 0); // black color
doc.setLineWidth(0.5);
doc.line(20, footerYStart, pageWidth - 20, footerYStart); // horizontal line

// Footer text
doc.text(
  "Email: support@fashionstudio.com | Phone: +94 11 234 5678 | Hotline: 1999",
  pageWidth / 2,
  footerYStart + 16,
  { align: "center" }
);
doc.text(
  "Business Hours: Monday - Saturday, 9:00 AM - 8:00 PM",
  pageWidth / 2,
  footerYStart + 24,
  { align: "center" }
);


  // ---------- SAVE ----------
  const date = new Date().toISOString().slice(0, 10);
  doc.save(`products_report_${date}.pdf`);
};






  return (
    
    <div className="min-h-screen bg-white">
      <HeaderP />
      {israteLimited && <RateLimitedUI/>}
      <div className="mt-6 mb-6 relative max-w-7xl mx-auto px-4">
  {/* Centered search bar */}
  <div className="flex justify-center">
    <input
      type="text"
      list="brandOptions"
      placeholder="Search by title or brand or category..."
      className="input input-bordered w-full max-w-md"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
    <datalist id="brandOptions">
      {[...new Set(products
        .map(n => (n.brand ?? "").trim())
        .filter(Boolean)
      )].map(b => <option key={b} value={b} />)}
    </datalist>
  </div>

  {/* New Item button absolutely positioned in top right corner of this row */}
<div className="absolute top-0 right-4">
 <button type="button" onClick={handleDownloadPDF} className="btn btn-primary bg-black">
  <File className="size-5"/>
  <span>Get PDF</span>
</button>

</div>

</div>

 


    <div className="max-w-7xl mx-auto p-4 mt-6">

      {loading && <div className="text-center text-primary py-10">Loading products... </div>}

      {products.length === 0 && !israteLimited && <NotesNotFound />}
{search && !loading && productsToDisplay.length === 0 && (
  <div className="text-center text-base-content/70 py-10">
    No matches for “{search}”.
  </div>
)}




{productsToDisplay.length > 0 && !israteLimited && (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
    {productsToDisplay.map((product) => (
      <NoteCard2 key={product._id} product={product} setProducts={setProducts}/>
    ))}
  </div>
)}


    </div>

 <FooterP />
    </div>
  )
}

export default HomePage
