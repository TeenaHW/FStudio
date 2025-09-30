import SupplierTransaction from "../models/SupplierTransaction.js";

export const getAllSupplierTransactions = async (req, res) => {
  try {
    const { description } = req.query;
    let filter = {};
    
    if (description) {
      filter.description = { $regex: description, $options: 'i' };
    }
    
    const transactions = await SupplierTransaction.find(filter)
      .sort({ createdAt: -1 });
    
    res.json(transactions);
  } catch (error) {
    console.error("Error in getAllSupplierTransactions:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateSupplierTransaction = async (req, res) => {
  try {
    const { paid_status } = req.body;
    const updateData = { paid_status };
    
    if (paid_status === "Paid") {
      updateData.paid_date = new Date();
      updateData.is_payable = false;
    } else {
      updateData.paid_date = null;
      updateData.is_payable = true;
    }
    
    const updatedTransaction = await SupplierTransaction.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );
    
    if (!updatedTransaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }
    
    res.json(updatedTransaction);
  } catch (error) {
    console.error("Error in updateSupplierTransaction:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteSupplierTransaction = async (req, res) => {
  try {
    const deletedTransaction = await SupplierTransaction.findByIdAndDelete(req.params.id);
    
    if (!deletedTransaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }
    
    res.json({ message: "Transaction deleted successfully" });
  } catch (error) {
    console.error("Error in deleteSupplierTransaction:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// For product manager to create transactions
export const createSupplierTransaction = async (req, res) => {
  try {
    const transaction = new SupplierTransaction(req.body);
    const savedTransaction = await transaction.save();
    res.status(201).json(savedTransaction);
  } catch (error) {
    console.error("Error in createSupplierTransaction:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};