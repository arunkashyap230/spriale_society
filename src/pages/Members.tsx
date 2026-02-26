import { useState } from "react";

import { Input } from "@/components/ui/input";
import { Search, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const membersData = [
  { id: "MSR-0001", name: "Satyam Ray", email: "satyam.ray@example.com", phone: "+919810000001", city: "Bangalore, Karnataka", kyc: "Verified", fee: "Due", status: "active", joinDate: "9/16/2025" },
  { id: "MSR-0002", name: "Ananya Singh", email: "ananya.singh@example.com", phone: "+919810000002", city: "Delhi, Delhi", kyc: "Verified", fee: "Paid", status: "active", joinDate: "8/10/2025" },
  { id: "MSR-0003", name: "Rohit Sharma", email: "rohit.sharma@example.com", phone: "+919810000003", city: "Mumbai, Maharashtra", kyc: "Pending", fee: "Due", status: "active", joinDate: "7/22/2025" },
  { id: "MSR-0004", name: "Priya Nair", email: "priya.nair@example.com", phone: "+919810000004", city: "Chennai, Tamil Nadu", kyc: "Verified", fee: "Paid", status: "active", joinDate: "6/15/2025" },
  { id: "MSR-0005", name: "Vikram Patel", email: "vikram.patel@example.com", phone: "+919810000005", city: "Ahmedabad, Gujarat", kyc: "Verified", fee: "Paid", status: "active", joinDate: "5/20/2025" },
  { id: "MSR-0006", name: "Sneha Verma", email: "sneha.verma@example.com", phone: "+919810000006", city: "Pune, Maharashtra", kyc: "Pending", fee: "Due", status: "inactive", joinDate: "4/10/2025" },
];

const summaryCards = [
  { label: "Total Members", value: membersData.length, className: "stat-card-blue", icon: "👥" },
  { label: "KYC Verified", value: membersData.filter(m => m.kyc === "Verified").length, className: "stat-card-cyan", icon: "✅" },
  { label: "Fee Paid", value: membersData.filter(m => m.fee === "Paid").length, className: "stat-card-green", icon: "💳" },
  { label: "Active Members", value: membersData.filter(m => m.status === "active").length, className: "stat-card-orange", icon: "👤" },
];

const kycClass: Record<string, string> = { Verified: "status-verified", Pending: "status-pending" };
const feeClass: Record<string, string> = { Paid: "status-paid", Due: "status-due" };
const statusClass: Record<string, string> = { active: "status-active", inactive: "status-failed" };

const feeCollectionData = [
  { memberId: "MSR-0001", name: "Satyam Ray", dueAmount: 1000, dueDate: "12/31/2025" },
  { memberId: "MSR-0002", name: "Ananya Singh", dueAmount: 1000, dueDate: "12/31/2025" },
  { memberId: "MSR-0003", name: "Rohit Sharma", dueAmount: 1000, dueDate: "12/31/2025" },
  { memberId: "MSR-0004", name: "Priya Nair", dueAmount: 1000, dueDate: "12/31/2025" },
  { memberId: "MSR-0005", name: "Vikram Patel", dueAmount: 1000, dueDate: "12/31/2025" },
  { memberId: "MSR-0006", name: "Sneha Verma", dueAmount: 1000, dueDate: "12/31/2025" },
];


const profileMembersData = [
  { memberId: "MSR-0001", name: "Satyam Ray", status: "active", email: "satyam.ray@example.com", phone: "+919810000001", address: "12 MG Road, Bangalore, Karnataka - 560001", aadhaar: "1234-5678-9012", pan: "ABCDE1234F", kycStatus: "Verified" },
  { memberId: "MSR-0002", name: "Ananya Singh", status: "active", email: "ananya.singh@example.com", phone: "+919810000002", address: "22 Connaught Place, New Delhi, Delhi - 110001", aadhaar: "2211-3344-5566", pan: "FGHIJ5678K", kycStatus: "Verified" },
  { memberId: "MSR-0003", name: "Rohit Sharma", status: "active", email: "rohit.sharma@example.com", phone: "+919810000003", address: "54 Linking Road, Mumbai, Maharashtra - 400050", aadhaar: "4433-2211-8899", pan: "KLMNO2468P", kycStatus: "Pending" },
  { memberId: "MSR-0004", name: "Priya Nair", status: "active", email: "priya.nair@example.com", phone: "+919810000004", address: "7 Anna Salai, Chennai, Tamil Nadu - 600002", aadhaar: "7788-9900-1122", pan: "PQRST1357L", kycStatus: "Verified" },
  { memberId: "MSR-0005", name: "Vikram Patel", status: "active", email: "vikram.patel@example.com", phone: "+919810000005", address: "18 C.G. Road, Ahmedabad, Gujarat - 380009", aadhaar: "9900-1122-3344", pan: "UVWXY8642M", kycStatus: "Verified" },
  { memberId: "MSR-0006", name: "Sneha Verma", status: "inactive", email: "sneha.verma@example.com", phone: "+919810000006", address: "41 FC Road, Pune, Maharashtra - 411004", aadhaar: "5566-7788-1100", pan: "ZABCD9753N", kycStatus: "Pending" },
];

const Members = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [registrationStep, setRegistrationStep] = useState(1);
 
  const [selectedProfileMemberId, setSelectedProfileMemberId] = useState(profileMembersData[0].memberId);

  const selectedProfileMember = profileMembersData.find((member) => member.memberId === selectedProfileMemberId) ?? profileMembersData[0];

  const filtered = membersData.filter((m) => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) || m.id.toLowerCase().includes(search.toLowerCase()) || m.email.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || m.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Members Management</h1>
          <p className="text-sm text-muted-foreground">Manage society members, KYC verification, and membership fees</p>
        </div>
        <Button className="gap-2">
          <UserPlus className="w-4 h-4" /> Add Member
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {summaryCards.map((c) => (
          <div key={c.label} className={`stat-card ${c.className} flex items-center gap-4`}>
            <span className="text-3xl">{c.icon}</span>
            <div>
              <p className="text-3xl font-bold">{c.value}</p>
              <p className="text-xs opacity-80">{c.label}</p>
            </div>
          </div>
        ))}
      </div>

      <Tabs defaultValue="all-members">
        <TabsList>
          <TabsTrigger value="all-members">ALL MEMBERS</TabsTrigger>
          <TabsTrigger value="registration">MEMBER REGISTRATION</TabsTrigger>
          <TabsTrigger value="fee">FEE COLLECTION</TabsTrigger>
          <TabsTrigger value="profile">PROFILE MANAGEMENT</TabsTrigger>
        </TabsList>

        <TabsContent value="all-members" className="mt-4">
          <div className="bg-card rounded-xl shadow-sm border border-border">
            {/* Filters */}
            <div className="p-4 flex items-center gap-4 border-b border-border">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search by name, email, or member ID" className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Status</span>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="border border-input rounded-md px-3 py-2 text-sm bg-card"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="table-header-row">
                    <th className="text-left px-6 py-3 text-sm font-semibold">Member ID</th>
                    <th className="text-left px-6 py-3 text-sm font-semibold">Member Details</th>
                    <th className="text-left px-6 py-3 text-sm font-semibold">Contact</th>
                    <th className="text-left px-6 py-3 text-sm font-semibold">KYC Status</th>
                    <th className="text-left px-6 py-3 text-sm font-semibold">Fee Status</th>
                    <th className="text-left px-6 py-3 text-sm font-semibold">Member Status</th>
                    <th className="text-left px-6 py-3 text-sm font-semibold">Join Date</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((m) => (
                    <tr key={m.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="px-6 py-4 text-sm font-medium text-primary">{m.id}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                            {m.name.split(" ").map(n => n[0]).join("")}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-foreground">{m.name}</p>
                            <p className="text-xs text-muted-foreground">{m.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-foreground">{m.phone}</p>
                        <p className="text-xs text-muted-foreground">{m.city}</p>
                      </td>
                      <td className="px-6 py-4"><span className={`status-chip ${kycClass[m.kyc]}`}>{m.kyc}</span></td>
                      <td className="px-6 py-4"><span className={`status-chip ${feeClass[m.fee]}`}>{m.fee}</span></td>
                      <td className="px-6 py-4"><span className={`status-chip ${statusClass[m.status]}`}>{m.status}</span></td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{m.joinDate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="registration" className="mt-4">
          {/* <div className="bg-card rounded-xl shadow-sm border border-border p-8 text-center text-muted-foreground">
            Member Registration form coming soon */}
            <div className="bg-card rounded-xl shadow-sm border border-border p-6 md:p-8 space-y-8">
            <div className="flex items-center gap-3 text-sm overflow-x-auto pb-2">
              {["Basic Information", "Address Details", "KYC Documents", "Review & Submit"].map((label, index) => {
                const stepNumber = index + 1;
                const isActive = registrationStep === stepNumber;
                const isCompleted = registrationStep > stepNumber;

                return (
                  <div key={label} className="flex items-center shrink-0">
                    <div className={`w-7 h-7 rounded-full text-xs font-semibold flex items-center justify-center ${isActive || isCompleted ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                      {stepNumber}
                    </div>
                    <span className={`ml-2 ${isActive ? "text-foreground font-medium" : "text-muted-foreground"}`}>{label}</span>
                    {stepNumber < 4 && <div className="w-12 h-px bg-border mx-3" />}
                  </div>
                );
              })}
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Full Name *</label>
                <Input placeholder="Enter full name" />
              </div>

              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Email *</label>
                <Input type="email" placeholder="Enter email address" />
              </div>

              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Mobile *</label>
                <Input placeholder="Enter mobile number" />
              </div>

              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Date of Birth</label>
                <Input type="date" />
              </div>
            </div>

            <div className="flex justify-end">
              <Button onClick={() => setRegistrationStep((current) => Math.min(current + 1, 4))}>NEXT</Button>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="fee" className="mt-4">
          {/* <div className="bg-card rounded-xl shadow-sm border border-border p-8 text-center text-muted-foreground">
            Fee Collection module coming soon */}
            <div className="bg-card rounded-xl shadow-sm border border-border p-6 md:p-8">
            <h3 className="text-2xl font-semibold text-foreground mb-6">
              Pending Fee Collection ({feeCollectionData.length} members)
            </h3>

            <div className="divide-y divide-border">
              {feeCollectionData.map((member) => (
                <div
                  key={member.memberId}
                  className="py-5 grid md:grid-cols-[1.4fr_1fr_auto_auto] gap-4 md:gap-6 items-center"
                >
                  <div>
                    <p className="text-2xl font-semibold text-foreground">{member.name}</p>
                    <p className="text-muted-foreground">{member.memberId}</p>
                  </div>

                  <div>
                    <p className="text-lg text-foreground">Due Amount: ₹{member.dueAmount}</p>
                    <p className="text-muted-foreground">Due: {member.dueDate}</p>
                  </div>

                  <span className="inline-flex items-center justify-center rounded-full bg-rose-100 text-rose-700 px-4 py-1.5 text-sm font-semibold w-fit">
                    Payment Due
                  </span>

                  <Button size="sm" className="w-fit">COLLECT FEE</Button>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>
        <TabsContent value="profile" className="mt-4">
          {/* <div className="bg-card rounded-xl shadow-sm border border-border p-8 text-center text-muted-foreground">
            Profile Management coming soon */}
            <div className="bg-card rounded-xl shadow-sm border border-border p-6 md:p-8 grid lg:grid-cols-[320px_1fr] gap-6">
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-4">Select Member</h3>
              <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
                {profileMembersData.map((member) => {
                  const isSelected = selectedProfileMember.memberId === member.memberId;

                  return (
                    <button
                      key={member.memberId}
                      type="button"
                      onClick={() => setSelectedProfileMemberId(member.memberId)}
                      className={`w-full text-left rounded-lg border p-4 transition-colors ${isSelected ? "bg-primary/10 border-primary/30" : "bg-card border-border hover:bg-muted/40"}`}
                    >
                      <p className="text-xl font-semibold text-foreground">{member.name}</p>
                      <p className="text-sm text-muted-foreground">{member.memberId} • {member.status}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border border-border rounded-lg p-6">
              <h3 className="text-3xl font-semibold text-foreground mb-6">Manage {selectedProfileMember.name}</h3>

              <div className="space-y-6 text-foreground">
                <div>
                  <p className="text-2xl mb-2">Contact Information</p>
                  <p className="text-xl"><span className="font-semibold">Email:</span> {selectedProfileMember.email}</p>
                  <p className="text-xl"><span className="font-semibold">Mobile:</span> {selectedProfileMember.phone}</p>
                </div>

                <div>
                  <p className="text-2xl mb-2">Address</p>
                  <p className="text-xl text-muted-foreground">{selectedProfileMember.address}</p>
                </div>

                <div>
                  <p className="text-2xl mb-2">KYC Information</p>
                  <p className="text-xl"><span className="font-semibold">Aadhar:</span> {selectedProfileMember.aadhaar}</p>
                  <p className="text-xl"><span className="font-semibold">PAN:</span> {selectedProfileMember.pan}</p>
                </div>

                <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-sm font-semibold ${selectedProfileMember.kycStatus === "Verified" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                  KYC {selectedProfileMember.kycStatus}
                </span>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Members;
