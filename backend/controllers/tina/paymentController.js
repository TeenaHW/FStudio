import Payment from "../models/Payment.js";

export const getAllPayments = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    let filter = {};
    
    if (startDate && endDate) {
      filter.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }
    
    const payments = await Payment.find(filter).sort({ createdAt: -1 });
    res.json(payments);
  } catch (error) {
    console.error("Error in getAllPayments:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getPaymentById = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id);
    
    if (!payment) {
      return res.status(404).json({ message: "Payment not found" });
    }
    
    res.json(payment);
  } catch (error) {
    console.error("Error in getPaymentById:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const createPayment = async (req, res) => {
  try {
    const { final_amount, createdAt } = req.body;
    
    const payment = new Payment({
      final_amount,
      createdAt: createdAt || new Date()
    });
    
    const savedPayment = await payment.save();
    res.status(201).json(savedPayment);
  } catch (error) {
    console.error("Error in createPayment:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updatePayment = async (req, res) => {
  try {
    const { final_amount, createdAt } = req.body;
    
    const updatedPayment = await Payment.findByIdAndUpdate(
      req.params.id,
      { final_amount, createdAt },
      { new: true }
    );

    if (!updatedPayment) {
      return res.status(404).json({ message: "Payment not found" });
    }

    res.json(updatedPayment);
  } catch (error) {
    console.error("Error in updatePayment:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deletePayment = async (req, res) => {
  try {
    const deletedPayment = await Payment.findByIdAndDelete(req.params.id);
    
    if (!deletedPayment) {
      return res.status(404).json({ message: "Payment not found" });
    }

    res.json({ message: "Payment deleted successfully" });
  } catch (error) {
    console.error("Error in deletePayment:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
