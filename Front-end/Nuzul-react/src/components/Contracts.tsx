import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import {
  Search,
  FileText,
  Building2,
  Calendar,
  PoundSterling,
  AlertCircle,
  CheckCircle2,
  Clock,
  Pencil
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Label } from "./ui/label";
import type { Contract } from '../types/contract';
import contractService from '../services/contractService';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

type ModalType = 'details' | 'renew' | 'create' | null;


export function Contracts() {
  const currency = localStorage.getItem('currency') || 'SAR';
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [contracts, setContracts] = useState<Contract[]>([]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [open, setOpen] = useState(false);
  const [modalType, setModalType] = useState<ModalType>(null);
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);
  const [mode, setMode] = useState<"view" | "edit">("view");

  useEffect(() => {
    setLoading(true);

    contractService
      .getAll()
      .then((data: any[]) => {
        const now = new Date();
        const mapped = Array.isArray(data)
          ? data.map(c => {
            // Auto Status Logic
            const endDate = new Date(c.endDate);
            const diffDays = Math.ceil((endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

            let autoStatus = c.status;
            if (c.status !== 'TERMINATED') {
              if (diffDays < 0) autoStatus = 'EXPIRED';
              else if (diffDays <= 30) autoStatus = 'EXPIRING';
              else autoStatus = 'ACTIVE';
            }

            return {
              ...c,
              hotelId: c.hotel?.id,
              status: autoStatus
            };
          })
          : [];

        setContracts(mapped);
        setError("");
      })
      .catch((err) => {
        console.error("Fetch contracts error:", err);
        setError("Failed to load contracts. Please try again later.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);


  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <p className="text-lg"> Loading ... </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <div className="text-red-600 text-lg">{error}</div>
      </div>
    );
  }

  const closeModal = () => {
    setOpen(false);
    setModalType(null);
    setSelectedContract(null);
    setMode("view");
  };

  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <p className="text-lg"> Loading ... </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <div className="text-red-600 text-lg">{error}</div>
      </div>
    );
  }
  const filteredContracts = Array.isArray(contracts)
    ? contracts.filter(
      // const filteredContracts = contracts.filter(
      contract => {
        const matchesSearch =
          contract.vendorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          contract.contractType.toLowerCase().includes(searchTerm.toLowerCase()) ||
          contract.description.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesFilter = filterStatus === 'all' || contract.status === filterStatus;

        return matchesSearch && matchesFilter;
      })
    : []
    ;




  const getStatusIcon = (status: string) => {
    const s = (status || "").toUpperCase();
    switch (s) {
      case 'ACTIVE':
        return <CheckCircle2 className="w-4 h-4" />;
      case 'EXPIRED':
      case 'TERMINATED':
        return <AlertCircle className="w-4 h-4" />;
      case 'EXPIRING':
        return <Clock className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const getStatusVariant = (status: string): 'default' | 'outline' | 'destructive' => {
    const s = (status || "").toUpperCase();
    switch (s) {
      case 'ACTIVE':
        return 'default';
      case 'EXPIRING':
        return 'outline';
      case 'EXPIRED':
      case 'TERMINATED':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  const stats = {
    total: contracts.length,
    active: contracts.filter(c => c.status === 'ACTIVE').length,
    pending: contracts.filter(c => c.status === 'EXPIRING').length,
    expired: contracts.filter(c => c.status === 'EXPIRED').length,
    terminated: contracts.filter(c => c.status === 'TERMINATED').length,
    totalValue: contracts
      .filter(c => c.status === 'ACTIVE')
      .reduce((sum, c) => sum + c.totalValue, 0),
  };

  const isReadOnly = mode === "view";

  // console.log(contracts, Array.isArray(contracts));


  return (
    <div className="space-y-6">

      {/* نافذة تأكيد الحذف */}
      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Delete Contract</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this contract?
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={async () => {
                if (!selectedContract) return;
                try {
                  await contractService.remove(String(selectedContract.id));
                  setContracts((prev) => prev.filter((c) => c.id !== selectedContract.id));
                  setDeleteOpen(false);
                  setSelectedContract(null);
                } catch (e: any) {
                  alert(e?.response?.data?.message ?? "Delete failed");
                }
              }}
            >
              Delete
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={open} onOpenChange={(v) => (v ? setOpen(true) : closeModal())}>
        <DialogContent>
          <DialogDescription className="sr-only">
            Dialog description
          </DialogDescription>

          <DialogHeader>

            <DialogTitle>
              {modalType === "details"
                ? mode === "edit"
                  ? "Edit Contract"
                  : "Contract Details"
                : modalType === "create"
                  ? "New Contract"
                  : "Renew Contract"}
            </DialogTitle>

          </DialogHeader>

          {/* EDIT */}


          {/* {mode === "edit" && selectedContract && ( */}
          {selectedContract && ((modalType === "details" && mode === "edit") || modalType === "create") && (
            <div className="space-y-4">

              {/* Vendor + Type */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Vendor Name</Label>
                  <Input
                    disabled={isReadOnly}

                    value={selectedContract.vendorName}
                    onChange={(e) =>
                      setSelectedContract({ ...selectedContract, vendorName: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contractType">Contract Type</Label>
                  <Select
                    value={selectedContract.contractType}
                    onValueChange={(value) => setSelectedContract({ ...selectedContract, contractType: value as any })}
                    disabled={isReadOnly}
                  >
                    <SelectTrigger id="contractType">
                      <SelectValue placeholder="Select contract type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="LAUNDRY">Laundry</SelectItem>
                      <SelectItem value="CATERING">Catering</SelectItem>
                      <SelectItem value="MAINTENANCE">Maintenance</SelectItem>
                      <SelectItem value="SECURITY">Security</SelectItem>
                      <SelectItem value="IT">IT</SelectItem>
                      <SelectItem value="OTHER">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={selectedContract.status}
                    onValueChange={(value) => setSelectedContract({ ...selectedContract, status: value as any })}
                    disabled={isReadOnly}
                  >
                    <SelectTrigger id="status">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ACTIVE">Active</SelectItem>
                      <SelectItem value="EXPIRING">Expiring Soon</SelectItem>
                      <SelectItem value="EXPIRED">Expired</SelectItem>
                      <SelectItem value="TERMINATED">Terminated</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Contact Name + Email */}
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Contact Name</Label>
                  <Input
                    disabled={isReadOnly}

                    value={selectedContract.contactPerson}
                    onChange={(e) =>
                      setSelectedContract({ ...selectedContract, contactPerson: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label>Contact Email</Label>
                  <Input
                    disabled={isReadOnly}

                    value={selectedContract.contactEmail}
                    onChange={(e) =>
                      setSelectedContract({ ...selectedContract, contactEmail: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label>Contact Phone</Label>
                  <Input
                    disabled={isReadOnly}

                    value={selectedContract.contactPhone}
                    onChange={(e) =>
                      setSelectedContract({ ...selectedContract, contactPhone: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label>Description</Label>
                <Input
                  disabled={isReadOnly}

                  value={selectedContract.description}
                  onChange={(e) =>
                    setSelectedContract({ ...selectedContract, description: e.target.value })
                  }
                />
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Start Date</Label>
                  <Input
                    disabled={isReadOnly}

                    type="date"
                    value={selectedContract.startDate}
                    onChange={(e) =>
                      setSelectedContract({ ...selectedContract, startDate: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label>End Date</Label>
                  <Input
                    disabled={isReadOnly}

                    type="date"
                    value={selectedContract.endDate}
                    onChange={(e) =>
                      setSelectedContract({ ...selectedContract, endDate: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* Value + Status */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Total Value ({currency})</Label>
                  <Input
                    disabled={isReadOnly}

                    type="number"
                    min={0}
                    value={selectedContract.totalValue}
                    onChange={(e) =>
                      setSelectedContract({
                        ...selectedContract,
                        totalValue: e.target.value === "" ? "" as unknown as number : Number(e.target.value),
                      })
                    }
                  />
                </div>


              </div>

              {/* Notes */}
              <div className="space-y-2">
                <Label>Notes</Label>
                <Input
                  disabled={isReadOnly}

                  value={selectedContract.notes || ""}
                  onChange={(e) =>
                    setSelectedContract({ ...selectedContract, notes: e.target.value })
                  }
                />
              </div>

              {/* Actions */}


              <div className="flex justify-end gap-2 pt-3">

                <Button variant="outline" onClick={closeModal}>
                  {isReadOnly ? "Close" : "Cancel"}
                </Button>
                {!isReadOnly && (
                  <Button
                    onClick={async () => {
                      if (!selectedContract) return;

                      if (
                        !selectedContract.vendorName ||
                        !selectedContract.contractType ||
                        !selectedContract.startDate ||
                        !selectedContract.endDate ||
                        selectedContract.totalValue <= 0

                      ) {
                        alert("Please fill all required fields");
                        return;
                      }

                      if (selectedContract.endDate < selectedContract.startDate) {
                        alert("End date must be after start date");
                        return;
                      }



                      try {
                        if (modalType === "create") {
                          const { id, ...payload } = selectedContract;
                          await contractService.create(payload);
                          const data = await contractService.getAll();
                          setContracts(data);
                        } else {
                          const { id, ...payload } = selectedContract;
                          // إذا hotelId غير موجود أو null، خذه من localStorage
                          const hotelId = selectedContract.hotelId ?? Number(localStorage.getItem("hotelId") || 0);

                          await contractService.update(String(id), {
                            ...payload,
                            hotelId,
                            contactPerson: selectedContract.contactPerson,
                            contactPhone: selectedContract.contactPhone,
                            contactEmail: selectedContract.contactEmail,
                          });
                          const data = await contractService.getAll();
                          setContracts(data);
                        }
                      } catch (e: any) {
                        console.log("SERVER ERROR:", e.response?.data); // 👈 هنا
                      }


                      closeModal();
                    }}
                  >
                    {modalType === "create" ? "Create" : "Save"}
                  </Button>
                )}
              </div>

            </div>
          )}

          {/* RENEW UI (Redirect to Email) */}
          {selectedContract && modalType === "renew" && (
            <div className="space-y-4 pt-2">
              <p className="text-neutral-600">
                You are about to renew the contract with <span className="font-semibold text-neutral-900">{selectedContract.vendorName}</span>.
                This will open your email client to send a renewal request to <span className="font-semibold text-blue-600">{selectedContract.contactEmail}</span>.
              </p>

              <div className="bg-neutral-50 p-4 rounded-lg space-y-2">
                <p className="text-xs text-neutral-500 uppercase font-bold">Email Preview</p>
                <div className="text-sm space-y-1">
                  <p><span className="text-neutral-400">To:</span> {selectedContract.contactEmail}</p>
                  <p><span className="text-neutral-400">Subject:</span> Contract Renewal Request - {selectedContract.vendorName}</p>
                  <p className="pt-2 italic text-neutral-500">
                    Dear {selectedContract.contactPerson}, we would like to discuss the renewal of our {selectedContract.contractType.toLowerCase()} contract...
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" onClick={closeModal}>Cancel</Button>
                <Button
                  className="flex-1"
                  onClick={() => {
                    const subject = encodeURIComponent(`Contract Renewal Request - ${selectedContract.vendorName}`);
                    const body = encodeURIComponent(`Dear ${selectedContract.contactPerson},\n\nWe would like to formally request a discussion regarding the renewal of our current ${selectedContract.contractType.toLowerCase()} contract which is set to end on ${new Date(selectedContract.endDate).toLocaleDateString()}.\n\nPlease let us know when you are available to discuss the next steps.\n\nBest regards,\nManage Management`);
                    window.location.href = `mailto:${selectedContract.contactEmail}?subject=${subject}&body=${body}`;
                    closeModal();
                  }}
                >
                  Confirm & Open Email
                </Button>
              </div>
            </div>
          )}

          {/* VIEW DETAILS (Read-only UI) */}
          {selectedContract && modalType === "details" && mode === "view" && (
            <div className="space-y-6 pt-2">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <Label className="text-neutral-500">Vendor Name</Label>
                  <p className="text-lg font-semibold text-neutral-900">{selectedContract.vendorName}</p>
                </div>
                <div>
                  <Label className="text-neutral-500">Contract Type</Label>
                  <p className="text-lg font-semibold text-neutral-900">{selectedContract.contractType}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <Label className="text-neutral-500">Contact Person</Label>
                  <p className="font-medium text-neutral-900">{selectedContract.contactPerson}</p>
                </div>
                <div>
                  <Label className="text-neutral-500">Email Address</Label>
                  <p className="font-medium text-blue-600 underline">{selectedContract.contactEmail}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <Label className="text-neutral-500">Phone Number</Label>
                  <p className="font-medium text-neutral-900">{selectedContract.contactPhone}</p>
                </div>
                <div>
                  <Label className="text-neutral-500">Status</Label>
                  <div className="pt-1">
                    <Badge variant={getStatusVariant(selectedContract.status)}>
                      {selectedContract.status}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <Label className="text-neutral-500">Start Date</Label>
                  <p className="font-medium text-neutral-900">{new Date(selectedContract.startDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <Label className="text-neutral-500">End Date</Label>
                  <p className="font-medium text-neutral-900">{new Date(selectedContract.endDate).toLocaleDateString()}</p>
                </div>
              </div>

              <div>
                <Label className="text-neutral-500">Description</Label>
                <p className="text-neutral-700 bg-neutral-50 p-3 rounded-md mt-1 italic border border-neutral-100">
                  {selectedContract.description || "No description provided."}
                </p>
              </div>

              <div>
                <Label className="text-neutral-500">Total Value ({currency})</Label>
                <p className="text-xl font-bold text-neutral-900">
                  {currency} {Number(selectedContract.totalValue).toLocaleString()}
                </p>
              </div>

              <div>
                <Label className="text-neutral-500">Notes</Label>
                <p className="text-neutral-700 whitespace-pre-wrap bg-neutral-50 p-3 rounded-md mt-1 border border-neutral-100">
                  {selectedContract.notes || "No notes available."}
                </p>
              </div>

              <div className="flex justify-end pt-4 border-t">
                <Button variant="outline" onClick={closeModal} className="px-8">Close</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>




      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-neutral-900 mb-2">Third-Party Contracts</h1>
          <p className="text-neutral-600">Manage vendor contracts and agreements</p>
        </div>

        <Button
          onClick={() => {
            const emptyContract: Contract = {
              id: Date.now(),
              hotelId: Number(localStorage.getItem("hotelId") || 0),
              contactPerson: '',
              contactPhone: '',
              contactEmail: '',
              vendorName: '',
              contractType: "OTHER",
              description: '',
              startDate: '',
              endDate: '',
              totalValue: "" as unknown as number,
              status: 'ACTIVE',
              notes: ''
            };
            setSelectedContract(emptyContract);
            setModalType("create");
            setMode("edit");
            setOpen(true);
          }}
        >
          <FileText className="w-4 h-4 mr-2" />
          New Contract
        </Button>

      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <FileText className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-neutral-600">Total Contracts</p>
              <p className="text-neutral-900">{stats.total}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-neutral-600">Active</p>
              <p className="text-neutral-900">{stats.active}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Clock className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <p className="text-neutral-600">Pending</p>
              <p className="text-neutral-900">{stats.pending}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-100 rounded-lg">
              <AlertCircle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <p className="text-neutral-600">Expired</p>
              <p className="text-neutral-900">{stats.expired}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <PoundSterling className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-neutral-600">Active Value</p>
              <p className="text-neutral-900">{currency} {(stats.totalValue / 1000).toFixed(0)}k</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Card className="flex-1 p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <Input
              placeholder="Search contracts by vendor, type, or contact..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex gap-2">
            <Button
              variant={filterStatus === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilterStatus('all')}
            >
              All
            </Button>
            <Button
              variant={filterStatus === 'ACTIVE' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilterStatus('ACTIVE')}
            >
              Active
            </Button>
            <Button
              variant={filterStatus === 'EXPIRING' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilterStatus('EXPIRING')}
            >
              Expiring
            </Button>
            <Button
              variant={filterStatus === 'EXPIRED' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilterStatus('EXPIRED')}
            >
              Expired
            </Button>
          </div>
        </Card>
      </div>

      {/* Contracts List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">


        {filteredContracts.map((contract) => (
          <Card key={contract.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-50 rounded-lg">
                    <Building2 className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-neutral-900 mb-1">{contract.vendorName}</p>
                    <p className="text-neutral-600">{contract.contractType}</p>
                  </div>
                </div>
                <Badge
                  variant={getStatusVariant(contract.status)}
                  className="flex items-center gap-1"
                >
                  {getStatusIcon(contract.status)}
                  {contract.status.replace('-', ' ')}
                </Badge>
              </div>

              {/* Description */}
              <p className="text-neutral-600">{contract.description}</p>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-neutral-200">
                <div>
                  <div className="flex items-center gap-2 text-neutral-600 mb-1">
                    <Calendar className="w-4 h-4" />
                    <span>Start Date</span>
                  </div>
                  <p className="text-neutral-900">{new Date(contract.startDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-neutral-600 mb-1">
                    <Calendar className="w-4 h-4" />
                    <span>End Date</span>
                  </div>
                  <p className="text-neutral-900">{new Date(contract.endDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-neutral-600 mb-1">
                    <PoundSterling className="w-4 h-4" />
                    <span>Contract Value</span>
                  </div>
                  {/* <p className="text-neutral-900">${contract.value.toLocaleString()}</p> */}
                  <p className="text-neutral-900">{currency}{contract.totalValue.toLocaleString()}</p>
                </div>
              </div>

              {/* Notes */}
              {/* {contract.notes && (
                <div>
                  <p className="text-neutral-600 mb-1">Notes</p>
                  <p className="text-neutral-900">{contract.notes}</p>
                </div>
              )} */}

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    setSelectedContract(contract);
                    setDeleteOpen(true);
                  }}
                  className="p-2 hover:bg-red-50"
                  title="Delete"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </Button>
                {/* <Button variant="outline" size="sm" className="flex-1">
                  View Details
                </Button>
                <Button variant="default" size="sm" className="flex-1">
                  Renew Contract
                </Button>
                 */}
                {/* <div className="mt-4 flex gap-2"> */}

                <Button
                  variant="ghost"
                  size="sm"
                  title="Edit"
                  onClick={() => {
                    setSelectedContract(contract);
                    setModalType("details");
                    setMode("edit");
                    setOpen(true);
                  }}
                >
                  <Pencil className="w-4 h-4" />
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => {
                    setSelectedContract(contract);
                    setModalType("details");
                    setMode("view");
                    setOpen(true);
                  }}
                >
                  View Details
                </Button>

                {contract.status === 'ACTIVE' && (
                  <Button
                    variant="default"
                    size="sm"
                    className="flex-1"
                    onClick={() => {
                      setSelectedContract(contract);
                      setModalType("renew");
                      setOpen(true);
                    }}
                  >
                    Renew Contract
                  </Button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredContracts.length === 0 && (
        <Card className="p-12 text-center">
          <FileText className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
          <p className="text-neutral-900 mb-2">No contracts found</p>
          <p className="text-neutral-600">
            Try adjusting your search or filter criteria
          </p>
        </Card>
      )}
    </div>
  );
}
