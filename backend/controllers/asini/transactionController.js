// controllers/transactionController.js
import Transaction from "../modules/Transaction.js"; // adjust path if needed

// @desc    Create a new transaction
// @route   POST /api/transactions
// @access  Public (or protect if needed)
export const createTransaction = async (req, res) => {
  try {
    const { description, total_amount } = req.body;

    // validate required fields
    if (!description || !total_amount) {
      return res.status(400).json({ message: "Description and total_amount are required" });
    }

    // create transaction
    const transaction = new Transaction({
      description,
      total_amount,
    });

    await transaction.save();

    return res.status(201).json({
      message: "Transaction created successfully",
      transaction,
    });
  } catch (error) {
    console.error("Error creating transaction:", error);
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};


// @desc    Get all transactions
// @route   GET /api/transactions
// @access  Public
export const getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find().sort({ createdAt: -1 });
    return res.status(200).json(transactions);
  } catch (error) {
    console.error("Error fetching transactions:", error);
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Update a transaction
// @route   PUT /api/transactions/:id
// @access  Public
// export const updateTransaction = async (req, res) => {
//   try {
//     const { description, total_amount } = req.body;

//     const transaction = await Transaction.findById(req.params.id);
//     if (!transaction) {
//       return res.status(404).json({ message: "Transaction not found" });
//     }

//     if (description) transaction.description = description;
//     if (total_amount) transaction.total_amount = total_amount;

//     await transaction.save();

//     return res.status(200).json(transaction);

//   } catch (error) {
//     console.error("Error updating transaction:", error);
//     return res.status(500).json({ message: "Server error", error: error.message });
//   }
// };

// @desc    Update a transaction's description and total amount
// @route   PUT /api/transactions/:id
// @access  Public
export const updateTransaction = async (req, res) => {
  try {
    const { description, total_amount } = req.body;

    const transaction = await Transaction.findById(req.params.id);
    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    // Only update fields if they are provided
    if (description !== undefined) transaction.description = description;
    if (total_amount !== undefined) transaction.total_amount = total_amount;

    await transaction.save();

    return res.status(200).json(transaction);
  } catch (error) {
    console.error("Error updating transaction:", error);
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};


// @desc    Delete a transaction
// @route   DELETE /api/transactions/:id
// @access  Public
export const deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findByIdAndDelete(req.params.id);

    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    return res.status(200).json({ message: "Transaction deleted successfully" });
  } catch (error) {
    console.error("Error deleting transaction:", error);
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};
