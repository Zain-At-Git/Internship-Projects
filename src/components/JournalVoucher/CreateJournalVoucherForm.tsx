import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from '@/hooks/use-toast'; 

const CreateJournalVoucherForm = () => {
  const [bookingDate, setBookingDate] = useState('07/01/2025');

  const [voucherNo, setVoucherNo] = useState('JV-20250801-1');
  const [documentNo, setDocumentNo] = useState('');
  const [status, setStatus] = useState(true);

  const [accountName, setAccountName] = useState('');
  const [notes, setNotes] = useState('');
  const [debitAmount, setDebitAmount] = useState('');
  const [creditAmount, setCreditAmount] = useState('');

  const [journalEntries, setJournalEntries] = useState([]);
  const [subTotalDebit, setSubTotalDebit] = useState(0);
  const [subTotalCredit, setSubTotalCredit] = useState(0);

  const navigate = useNavigate();

  // Sample account data for the dropdown
  const accounts = [
    { id: 1, name: 'Cash' },
    { id: 2, name: 'Bank' },
    { id: 3, name: 'Accounts Receivable' },
    { id: 4, name: 'Sales Revenue' },
    { id: 5, name: 'Cost of Goods Sold' },
    { id: 6, name: 'ADVANCE TO VENDERS' },
    { id: 7, name: 'INVENTORY' },
  ];

  const recalculateTotals = (entries) => {
    const newSubTotalDebit = entries.reduce((sum, entry) => sum + (parseFloat(entry.debitAmount) || 0), 0);
    const newSubTotalCredit = entries.reduce((sum, entry) => sum + (parseFloat(entry.creditAmount) || 0), 0);
    setSubTotalDebit(newSubTotalDebit);
    setSubTotalCredit(newSubTotalCredit);
  };

  const handleAddEntry = () => {
    if (accountName && (debitAmount || creditAmount)) {
      const newEntry = {
        accountName,
        notes,
        debitAmount: debitAmount,
        creditAmount: creditAmount,
      };
      const updatedEntries = [...journalEntries, newEntry];
      setJournalEntries(updatedEntries);
      recalculateTotals(updatedEntries);

      // Clear input fields for the next entry
      setAccountName('');
      setNotes('');
      setDebitAmount('');
      setCreditAmount('');
    }
  };

  const handleDeleteEntry = (index) => {
    const updatedEntries = journalEntries.filter((_, i) => i !== index);
    setJournalEntries(updatedEntries);
    recalculateTotals(updatedEntries);
  };

  const handleUpdateEntry = (index, field, value) => {
    const updatedEntries = [...journalEntries];
    updatedEntries[index][field] = value;
    setJournalEntries(updatedEntries);
    recalculateTotals(updatedEntries);
  };

  const saveData = () => {
    console.log('Saving Journal Voucher:', {
      bookingDate,
      voucherNo,
      documentNo,
      status,
      entries: journalEntries,
      subTotalDebit,
      subTotalCredit,
      totalDifference: subTotalDebit - subTotalCredit,
    });
  };

  const handleSave = () => {
    saveData();
    navigate('/journalvoucher');
    toast({
      title: "Success!",
      description: "Journal Voucher saved successfully.",
      variant: "default",
      duration: 3000,
    });
  };

  const handleSaveAndNew = () => {
    saveData();
    // Reset the form
    setBookingDate('07/01/2025');
    setVoucherNo('JV-20250801-1');
    setDocumentNo('');
    setStatus(true);
    setJournalEntries([]);
    setSubTotalDebit(0);
    setSubTotalCredit(0);
    toast({
      title: "Success!",
      description: "Journal Voucher saved. Form has been reset.",
      variant: "default",
      duration: 3000,
    });
  };

  const handleBack = () => {
    navigate('/journalvoucher');
    toast({
      title: "Navigation",
      description: "Navigating back to the previous page.",
      variant: "default",
      duration: 2000,
    });
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md w-full">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Create New Journal Voucher</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div>
          <label htmlFor="bookingDate" className="block text-sm font-medium text-gray-700 mb-1">
            Booking Date<span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="bookingDate"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            value={bookingDate}
            onChange={(e) => setBookingDate(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="voucherNo" className="block text-sm font-medium text-gray-700 mb-1">
            Voucher No<span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="voucherNo"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-gray-100 focus:outline-none sm:text-sm"
            value={voucherNo}
            readOnly
          />
        </div>
        <div>
          <label htmlFor="documentNo" className="block text-sm font-medium text-gray-700 mb-1">
            Document No
          </label>
          <input
            type="text"
            id="documentNo"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            value={documentNo}
            onChange={(e) => setDocumentNo(e.target.value)}
          />
        </div>
      </div>

      <div className="mb-6">
        <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
          Status
        </label>
        <input
          type="checkbox"
          id="status"
          className="h-4 w-4 text-orange-500 focus:ring-orange-500 border-gray-300 rounded"
          checked={status}
          onChange={(e) => setStatus(e.target.checked)}
        />
      </div>

      <div className="mb-6">
        <div className="overflow-x-auto border border-gray-200 rounded-lg overflow-hidden">
          <table className="min-w-full">
            <thead className="bg-[#0C133A]">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider w-1/3 border-b border-r border-gray-200">Account Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider border-b border-r border-gray-200">Notes</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider border-b border-r border-gray-200">Debit Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider border-b border-r border-gray-200">Credit Amount</th>
                <th className="px-2 py-3 text-left text-xs font-medium text-white uppercase tracking-wider border-b border-gray-200">Action</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              <tr>
                <td className="px-6 py-4 whitespace-nowrap border-b border-r border-gray-200">
                  <select
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    value={accountName}
                    onChange={(e) => setAccountName(e.target.value)}
                  >
                    <option value="">Select Account Name</option>
                    {accounts.map((account) => (
                      <option key={account.id} value={account.name}>
                        {account.name}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-6 py-4 whitespace-nowrap border-b border-r border-gray-200">
                  <input
                    type="text"
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </td>
                <td className="px-6 py-4 whitespace-nowrap border-b border-r border-gray-200">
                  <input
                    type="number"
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm [appearance:textfield] [&::-webkit-outer-spin-button]:m-0 [&::-webkit-inner-spin-button]:m-0"
                    value={debitAmount}
                    onChange={(e) => setDebitAmount(e.target.value)}
                  />
                </td>
                <td className="px-6 py-4 whitespace-nowrap border-b border-r border-gray-200">
                  <input
                    type="number"
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm [appearance:textfield] [&::-webkit-outer-spin-button]:m-0 [&::-webkit-inner-spin-button]:m-0"
                    value={creditAmount}
                    onChange={(e) => setCreditAmount(e.target.value)}
                  />
                </td>
                <td className="px-2 py-4 whitespace-nowrap border-b border-gray-200 text-left text-sm font-medium">
                  <button
                    onClick={handleAddEntry}
                    className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded"
                  >
                    Add
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="mb-6">
        <div className="overflow-x-auto border border-gray-200 rounded-lg overflow-hidden">
          <table className="min-w-full">
            <thead className="bg-white">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-r border-gray-200">Account Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-r border-gray-200">Notes</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-r border-gray-200">Debit Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-r border-gray-200">Credit Amount</th>
                <th className="px-2 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">Action</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {journalEntries.map((entry, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-b border-r border-gray-200">{entry.accountName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-b border-r border-gray-200">
                    <input
                      type="text"
                      className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-center"
                      value={entry.notes}
                      onChange={(e) => handleUpdateEntry(index, 'notes', e.target.value)}
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-b border-r border-gray-200">
                    <input
                      type="number"
                      className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-center [appearance:textfield] [&::-webkit-outer-spin-button]:m-0 [&::-webkit-inner-spin-button]:m-0"
                      value={entry.debitAmount}
                      onChange={(e) => handleUpdateEntry(index, 'debitAmount', e.target.value)}
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-b border-r border-gray-200">
                    <input
                      type="number"
                      className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-center [appearance:textfield] [&::-webkit-outer-spin-button]:m-0 [&::-webkit-inner-spin-button]:m-0"
                      value={entry.creditAmount}
                      onChange={(e) => handleUpdateEntry(index, 'creditAmount', e.target.value)}
                    />
                  </td>
                  <td className="px-2 py-4 whitespace-nowrap text-left text-sm font-medium border-b border-gray-200">
                    <button
                      onClick={() => handleDeleteEntry(index)}
                      className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-md"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
              <tr className="bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900 border-r border-gray-200">Sub Total</td>
                <td className="px-6 py-4 whitespace-nowrap border-r border-gray-200"></td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900 border-r border-gray-200">{subTotalDebit.toFixed(2)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900 border-r border-gray-200">{subTotalCredit.toFixed(2)}</td>
                <td className="px-6 py-4 whitespace-nowrap"></td>
              </tr>
              <tr className="bg-gray-100">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900 border-r border-gray-200">Total</td>
                <td className="px-6 py-4 whitespace-nowrap border-r border-gray-200"></td>
                <td className="px-6 py-4 whitespace-nowrap border-r border-gray-200"></td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900 border-r border-gray-200">{(subTotalDebit - subTotalCredit).toFixed(2)}</td>
                <td className="px-6 py-4 whitespace-nowrap"></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex justify-start space-x-4">
        <button
          onClick={handleSaveAndNew}
          className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-md shadow-sm"
        >
          Save & New
        </button>
        <button
          onClick={handleSave}
          className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-md shadow-sm"
        >
          Save
        </button>
        <button
          onClick={handleBack}
          className="bg-gray-700 hover:bg-gray-800 text-white font-semibold py-2 px-4 rounded-md shadow-sm"
        >
          Back
        </button>
      </div>
    </div>
  );
};

export default CreateJournalVoucherForm;