import { useMemo, useState } from "react";
import { Pencil } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const accountsData = [
  { accountId: "ACC-10001", memberId: "MSR-0001", memberName: "Satyam Ray", mobile: "+919810000001", accountType: "Savings", balance: 12500.5, interestRate: "4%", status: "active" },
  { accountId: "ACC-10002", memberId: "MSR-0002", memberName: "Ananya Singh", mobile: "+919810000002", accountType: "FD", balance: 50000, interestRate: "6.5%", status: "active" },
  { accountId: "ACC-10003", memberId: "MSR-0003", memberName: "Rohit Sharma", mobile: "+919810000003", accountType: "RD", balance: 15000, interestRate: "5.5%", status: "active" },
  { accountId: "ACC-10004", memberId: "MSR-0004", memberName: "Priya Nair", mobile: "+919810000004", accountType: "Current", balance: 75000.75, interestRate: "3%", status: "active" },
  { accountId: "ACC-10005", memberId: "MSR-0005", memberName: "Vikram Patel", mobile: "+919810000005", accountType: "Savings", balance: 25000, interestRate: "4%", status: "active" },
  { accountId: "ACC-10006", memberId: "MSR-0006", memberName: "Sneha Verma", mobile: "+919810000006", accountType: "FD", balance: 90000, interestRate: "6.8%", status: "inactive" },
];

const recentTransactionsData = [
  { id: "TXN-0001", date: "4/5/2025", description: "Business account opening", amount: 75000.75, type: "credit" },
  { id: "TXN-0002", date: "3/10/2025", description: "Recurring deposit installment", amount: 5000, type: "credit" },
  { id: "TXN-0003", date: "2/20/2025", description: "Fixed deposit", amount: 50000, type: "credit" },
  { id: "TXN-0004", date: "1/15/2025", description: "Initial deposit", amount: 10000, type: "credit" },
];

const accountTypeClass: Record<string, string> = {
  Savings: "bg-blue-100 text-blue-700",
  FD: "bg-violet-100 text-violet-700",
  RD: "bg-sky-100 text-sky-700",
  Current: "bg-emerald-100 text-emerald-700",
};

const statusClass: Record<string, string> = {
  active: "bg-green-100 text-green-700",
  inactive: "bg-red-100 text-red-700",
};

const transactionTypeClass: Record<string, string> = {
  credit: "bg-green-100 text-green-700",
  debit: "bg-red-100 text-red-700",
};

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

const Accounts = () => {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [transactionType, setTransactionType] = useState("credit");
  const [newAccountStep, setNewAccountStep] = useState(1);
  const [selectedMemberForNewAccount, setSelectedMemberForNewAccount] = useState("");
  const [newAccountType, setNewAccountType] = useState("savings");
  const [openingBalance, setOpeningBalance] = useState("");

  const filteredAccounts = useMemo(() => {
    return accountsData.filter((account) => {
      const matchesSearch =
        account.accountId.toLowerCase().includes(search.toLowerCase()) ||
        account.memberId.toLowerCase().includes(search.toLowerCase()) ||
        account.memberName.toLowerCase().includes(search.toLowerCase()) ||
        account.mobile.includes(search);

      const matchesType = typeFilter === "all" || account.accountType.toLowerCase() === typeFilter;

      return matchesSearch && matchesType;
    });
  }, [search, typeFilter]);

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-foreground">Accounts Management</h1>

      <Tabs defaultValue="accounts">
        <TabsList>
          <TabsTrigger value="accounts">ACCOUNTS</TabsTrigger>
          <TabsTrigger value="transactions">TRANSACTIONS</TabsTrigger>
          <TabsTrigger value="new-account">ADD NEW ACCOUNT</TabsTrigger>
        </TabsList>

        <TabsContent value="accounts" className="mt-4 space-y-4">
          <div className="bg-card rounded-xl shadow-sm border border-border p-4 md:p-6">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-4 border-b border-border">
              <div className="w-full md:max-w-sm space-y-1">
                <label className="text-sm text-muted-foreground">Search Accounts</label>
                <Input
                  placeholder="Search by account/member/mobile"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>

              <div className="w-full md:w-56 space-y-1">
                <label className="text-sm text-muted-foreground">Account Type</label>
                <select
                  value={typeFilter}
                  onChange={(event) => setTypeFilter(event.target.value)}
                  className="w-full border border-input rounded-md px-3 py-2 text-sm bg-card"
                >
                  <option value="all">All</option>
                  <option value="savings">Savings</option>
                  <option value="fd">FD</option>
                  <option value="rd">RD</option>
                  <option value="current">Current</option>
                </select>
              </div>
            </div>

            <div className="hidden md:block overflow-x-auto">
              <table className="w-full mt-4">
                <thead>
                  <tr className="text-left text-sm text-muted-foreground border-b border-border">
                    <th className="py-3 px-2">Account ID</th>
                    <th className="py-3 px-2">Member ID</th>
                    <th className="py-3 px-2">Member Name</th>
                    <th className="py-3 px-2">Mobile</th>
                    <th className="py-3 px-2">Account Type</th>
                    <th className="py-3 px-2">Balance</th>
                    <th className="py-3 px-2">Interest Rate</th>
                    <th className="py-3 px-2">Status</th>
                    <th className="py-3 px-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAccounts.map((account) => (
                    <tr key={account.accountId} className="border-b border-border hover:bg-muted/40">
                      <td className="py-4 px-2 font-medium text-primary">{account.accountId}</td>
                      <td className="py-4 px-2 text-muted-foreground">{account.memberId}</td>
                      <td className="py-4 px-2 text-foreground">{account.memberName}</td>
                      <td className="py-4 px-2 text-muted-foreground">{account.mobile}</td>
                      <td className="py-4 px-2">
                        <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${accountTypeClass[account.accountType]}`}>
                          {account.accountType.toUpperCase()}
                        </span>
                      </td>
                      <td className="py-4 px-2 text-foreground">{currency.format(account.balance)}</td>
                      <td className="py-4 px-2 text-muted-foreground">{account.interestRate}</td>
                      <td className="py-4 px-2">
                        <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${statusClass[account.status]}`}>
                          {account.status}
                        </span>
                      </td>
                      <td className="py-4 px-2">
                        <button type="button" className="text-muted-foreground hover:text-foreground">
                          <Pencil className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="md:hidden mt-4 space-y-3">
              {filteredAccounts.map((account) => (
                <div key={account.accountId} className="rounded-lg border border-border p-4 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-primary">{account.accountId}</p>
                      <p className="text-sm text-muted-foreground">{account.memberId}</p>
                    </div>
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${statusClass[account.status]}`}>
                      {account.status}
                    </span>
                  </div>

                  <div>
                    <p className="font-medium text-foreground">{account.memberName}</p>
                    <p className="text-sm text-muted-foreground">{account.mobile}</p>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${accountTypeClass[account.accountType]}`}>
                      {account.accountType.toUpperCase()}
                    </span>
                    <p className="font-medium text-foreground">{currency.format(account.balance)}</p>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Interest: {account.interestRate}</span>
                    <button type="button" className="inline-flex items-center gap-1 text-primary">
                      <Pencil className="w-3.5 h-3.5" /> Edit
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredAccounts.length === 0 && (
              <p className="text-center text-muted-foreground py-8">No accounts found for current search/filter.</p>
            )}
          </div>
        </TabsContent>

        <TabsContent value="transactions" className="mt-4">
          <div className="bg-card rounded-xl shadow-sm border border-border p-4 md:p-6">
            <h2 className="text-2xl font-semibold text-foreground mb-4">Transaction Management</h2>

            <div className="grid lg:grid-cols-2 gap-6">
              <div className="border border-border rounded-lg p-4 md:p-5 space-y-4">
                <h3 className="text-xl font-semibold text-foreground">New Transaction</h3>

                <div className="space-y-2">
                  <label className="text-sm text-muted-foreground">Select Account</label>
                  <select className="w-full border border-input rounded-md px-3 py-2 text-sm bg-card">
                    <option value="">Select Account</option>
                    {accountsData.map((account) => (
                      <option key={account.accountId} value={account.accountId}>
                        {account.accountId} - {account.memberName}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Transaction Type</p>
                  <div className="flex items-center gap-5">
                    <label className="inline-flex items-center gap-2 text-sm text-foreground">
                      <input
                        type="radio"
                        name="transactionType"
                        value="credit"
                        checked={transactionType === "credit"}
                        onChange={(event) => setTransactionType(event.target.value)}
                      />
                      Credit
                    </label>
                    <label className="inline-flex items-center gap-2 text-sm text-foreground">
                      <input
                        type="radio"
                        name="transactionType"
                        value="debit"
                        checked={transactionType === "debit"}
                        onChange={(event) => setTransactionType(event.target.value)}
                      />
                      Debit
                    </label>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-muted-foreground">Amount (₹)</label>
                  <Input placeholder="Enter amount" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-muted-foreground">Description</label>
                  <textarea
                    rows={3}
                    placeholder="Enter transaction description"
                    className="w-full border border-input rounded-md px-3 py-2 text-sm bg-card"
                  />
                </div>

                <Button className="w-full">PROCESS TRANSACTION</Button>
              </div>

              <div className="border border-border rounded-lg p-4 md:p-5">
                <h3 className="text-xl font-semibold text-foreground mb-4">Recent Transactions</h3>
                <div className="divide-y divide-border">
                  {recentTransactionsData.map((transaction) => (
                    <div key={transaction.id} className="py-3 flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">{transaction.date}</p>
                        <p className="text-sm text-foreground">{transaction.description}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-sm font-semibold text-foreground">
                          {transaction.type === "credit" ? "+" : "-"}{currency.format(transaction.amount)}
                        </p>
                        <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${transactionTypeClass[transaction.type]}`}>
                          {transaction.type.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="new-account" className="mt-4">
          <div className="bg-card rounded-xl shadow-sm border border-border p-4 md:p-6">
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">+ Create New Account</h2>

            <div className="flex flex-wrap items-center gap-3 md:gap-5 text-sm mb-6 pb-4 border-b border-border">
              {["Select Member", "Account Details", "Confirmation"].map((label, index) => {
                const step = index + 1;
                const active = newAccountStep === step;
                const completed = newAccountStep > step;

                return (
                  <div key={label} className="flex items-center">
                    <span className={`w-6 h-6 rounded-full inline-flex items-center justify-center text-xs font-semibold ${active || completed ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                      {step}
                    </span>
                    <span className={`ml-2 ${active ? "text-foreground font-medium" : "text-muted-foreground"}`}>{label}</span>
                    {step < 3 && <span className="mx-3 w-10 h-px bg-border hidden sm:block" />}
                  </div>
                );
              })}
            </div>

            {newAccountStep === 1 && (
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">Step 1: Select Member</h3>
                <select
                  value={selectedMemberForNewAccount}
                  onChange={(event) => setSelectedMemberForNewAccount(event.target.value)}
                  className="w-full border border-input rounded-md px-3 py-2 text-sm bg-card"
                >
                  <option value="">Select Member</option>
                  {accountsData.map((account) => (
                    <option key={account.memberId} value={account.memberId}>
                      {account.memberId} - {account.memberName}
                    </option>
                  ))}
                </select>

                <div className="flex justify-end">
                  <Button
                    disabled={!selectedMemberForNewAccount}
                    onClick={() => setNewAccountStep(2)}
                  >
                    NEXT
                  </Button>
                </div>
              </div>
            )}

            {newAccountStep === 2 && (
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">Step 2: Account Details</h3>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm text-muted-foreground">Account Type</label>
                    <select
                      value={newAccountType}
                      onChange={(event) => setNewAccountType(event.target.value)}
                      className="w-full border border-input rounded-md px-3 py-2 text-sm bg-card"
                    >
                      <option value="savings">Savings</option>
                      <option value="fd">FD</option>
                      <option value="rd">RD</option>
                      <option value="current">Current</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-muted-foreground">Opening Balance (₹)</label>
                    <Input
                      placeholder="Enter opening balance"
                      value={openingBalance}
                      onChange={(event) => setOpeningBalance(event.target.value)}
                    />
                  </div>
                </div>

                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setNewAccountStep(1)}>BACK</Button>
                  <Button disabled={!openingBalance} onClick={() => setNewAccountStep(3)}>NEXT</Button>
                </div>
              </div>
            )}

            {newAccountStep === 3 && (
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">Step 3: Confirmation</h3>
                <div className="rounded-lg border border-border p-4 space-y-2 text-sm">
                  <p><span className="font-semibold text-foreground">Member:</span> {selectedMemberForNewAccount || "-"}</p>
                  <p><span className="font-semibold text-foreground">Account Type:</span> {newAccountType.toUpperCase()}</p>
                  <p><span className="font-semibold text-foreground">Opening Balance:</span> ₹{openingBalance || "0"}</p>
                </div>

                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setNewAccountStep(2)}>BACK</Button>
                  <Button>CREATE ACCOUNT</Button>
                </div>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
);
};
export default Accounts;
