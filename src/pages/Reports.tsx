 import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const reportCategories = [
  { key: "financial", label: "FINANCIAL REPORTS" },
  { key: "loan-outstanding", label: "LOAN OUTSTANDING REPORTS" },
  { key: "profit-loss", label: "PROFIT & LOSS REPORTS" },
  { key: "member-dividend", label: "MEMBER DIVIDEND REPORTS" },
] as const;

const reportTypeOptions = ["Daily", "Weekly", "Monthly", "Yearly"];

const Reports = () => {
  const [reportType, setReportType] = useState(reportTypeOptions[0]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="space-y-3">
        <h1 className="text-2xl md:text-4xl font-semibold text-primary">Reports</h1>
        <Button className="bg-violet-600 hover:bg-violet-700 text-white">DOWNLOAD ALL REPORTS PDF</Button>
      </div>

      <Tabs defaultValue="financial">
        <TabsList className="w-full justify-start overflow-x-auto">
          {reportCategories.map((category) => (
            <TabsTrigger key={category.key} value={category.key}>
              {category.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="financial" className="mt-4 space-y-4">
          <div className="bg-card rounded-xl shadow-sm border border-border p-4 md:p-6">
            <div className="border-l-4 border-primary pl-3 md:pl-4">
              <h3 className="text-xl md:text-3xl font-semibold text-foreground mb-4">Add Daily Report</h3>

              <div className="grid md:grid-cols-4 gap-3">
                <div className="space-y-1">
                  <label className="text-sm text-muted-foreground">Report Type</label>
                  <select
                    value={reportType}
                    onChange={(event) => setReportType(event.target.value)}
                    className="w-full border border-input rounded-md px-3 py-2 text-sm bg-card"
                  >
                    {reportTypeOptions.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-sm text-muted-foreground">Date</label>
                  <Input type="date" />
                </div>

                <div className="space-y-1">
                  <label className="text-sm text-muted-foreground">Amount</label>
                  <Input placeholder="Enter amount" />
                </div>

                <div className="space-y-1">
                  <label className="text-sm text-muted-foreground">Description</label>
                  <Input placeholder="Enter description" />
                </div>
              </div>

              <div className="mt-4">
                <Button variant="secondary">ADD REPORT</Button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button variant="outline">DOWNLOAD PDF</Button>
            <Button variant="outline">PRINT</Button>
          </div>

          <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px]">
                <thead>
                  <tr className="table-header-row">
                    <th className="text-left px-4 py-3 text-sm font-semibold">ID</th>
                    <th className="text-left px-4 py-3 text-sm font-semibold">Type</th>
                    <th className="text-left px-4 py-3 text-sm font-semibold">Date</th>
                    <th className="text-left px-4 py-3 text-sm font-semibold">Amount</th>
                    <th className="text-left px-4 py-3 text-sm font-semibold">Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">
                      No financial reports added yet
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="loan-outstanding" className="mt-4">
          <div className="bg-card rounded-xl shadow-sm border border-border p-8 text-center text-muted-foreground">
            Loan outstanding reports section coming soon.
          </div>
        </TabsContent>

        <TabsContent value="profit-loss" className="mt-4">
          <div className="bg-card rounded-xl shadow-sm border border-border p-8 text-center text-muted-foreground">
            Profit & loss reports section coming soon.
          </div>
        </TabsContent>

        <TabsContent value="member-dividend" className="mt-4">
          <div className="bg-card rounded-xl shadow-sm border border-border p-8 text-center text-muted-foreground">
            Member dividend reports section coming soon.
          </div>
        </TabsContent>
      </Tabs>
    </div>


  );
};

export default Reports;
 
 

