import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import {
  Search,
  FileText,
  Building2,
  Calendar,
  DollarSign,
  AlertCircle,
  CheckCircle2,
  Clock,
  Pencil
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
// import { Label } from 'recharts';
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';


interface Contract {
  id: string;
  vendorName: string;
  contractType: string;
  description: string;
  startDate: string;
  endDate: string;
  value: number;
  status: 'active' | 'expiring-soon' | 'expired';
  contactPerson: string;
  contactEmail: string;
  contactPhone: string;
  paymentTerms: string;
}

type ModalType = 'details' | 'renew' | 'create' | null;


export function Contracts() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [open, setOpen] = useState(false);
  const [modalType, setModalType] = useState<ModalType>(null);
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);
  const [mode, setMode] = useState<"view" | "edit">("view");


  // const emptyContract: Contract = {
  const makeEmptyContract = (): Contract => ({
    id: crypto.randomUUID(),
    vendorName: "",
    contractType: "",
    description: "",
    startDate: "",
    endDate: "",
    value: 0,
    status: "active",
    contactPerson: "",
    contactEmail: "",
    contactPhone: "",
    paymentTerms: "",
  });

  const openModal = (type: Exclude<ModalType, null>, contract: Contract) => {
    setModalType(type);
    setSelectedContract(contract);
    setOpen(true);
  };

  // const closeModal = () => {
  //   setOpen(false);
  //   setModalType(null);
  //   setSelectedContract(null);
  // };

  const closeModal = () => {
    setOpen(false);
    setModalType(null);
    setSelectedContract(null);
    setMode("view");
  };

  const [contracts, setContracts] = useState<Contract[]>([
    // const contracts: Contract[] = [


    {
      id: '1',
      vendorName: 'ABC Laundry Services',
      contractType: 'Laundry & Linen',
      description: 'Daily laundry and linen supply services',
      startDate: '2024-01-15',
      endDate: '2026-01-14',
      value: 45000,
      status: 'active',
      contactPerson: 'Maria Rodriguez',
      contactEmail: 'maria@abclaundry.com',
      contactPhone: '+1 (555) 111-2222',
      paymentTerms: 'Net 30',
    },
    {
      id: '2',
      vendorName: 'Fresh Foods Catering',
      contractType: 'Food & Beverage',
      description: 'Restaurant and room service catering',
      startDate: '2024-06-01',
      endDate: '2025-12-31',
      value: 120000,
      status: 'expiring-soon',
      contactPerson: 'James Chen',
      contactEmail: 'james@freshfoods.com',
      contactPhone: '+1 (555) 222-3333',
      paymentTerms: 'Net 15',
    },
    {
      id: '3',
      vendorName: 'SecureGuard Inc.',
      contractType: 'Security Services',
      description: '24/7 security personnel and monitoring',
      startDate: '2023-03-01',
      endDate: '2026-02-28',
      value: 85000,
      status: 'active',
      contactPerson: 'Robert Williams',
      contactEmail: 'rwilliams@secureguard.com',
      contactPhone: '+1 (555) 333-4444',
      paymentTerms: 'Net 30',
    },
    {
      id: '4',
      vendorName: 'CleanPro Maintenance',
      contractType: 'Cleaning Services',
      description: 'Daily housekeeping and deep cleaning services',
      startDate: '2024-02-01',
      endDate: '2025-01-31',
      value: 65000,
      status: 'expiring-soon',
      contactPerson: 'Patricia Martinez',
      contactEmail: 'patricia@cleanpro.com',
      contactPhone: '+1 (555) 444-5555',
      paymentTerms: 'Net 30',
    },
    {
      id: '5',
      vendorName: 'TechSupport Solutions',
      contractType: 'IT Services',
      description: 'IT infrastructure maintenance and support',
      startDate: '2023-07-01',
      endDate: '2025-06-30',
      value: 38000,
      status: 'active',
      contactPerson: 'David Kumar',
      contactEmail: 'dkumar@techsupport.com',
      contactPhone: '+1 (555) 555-6666',
      paymentTerms: 'Net 45',
    },
    {
      id: '6',
      vendorName: 'Elite Spa Services',
      contractType: 'Spa & Wellness',
      description: 'Spa operations and wellness services',
      startDate: '2022-09-01',
      endDate: '2024-08-31',
      value: 55000,
      status: 'expired',
      contactPerson: 'Jennifer Lee',
      contactEmail: 'jlee@elitespa.com',
      contactPhone: '+1 (555) 666-7777',
      paymentTerms: 'Net 30',
    },
    {
      id: '7',
      vendorName: 'GreenGarden Landscaping',
      contractType: 'Landscaping',
      description: 'Garden maintenance and landscaping services',
      startDate: '2024-04-01',
      endDate: '2027-03-31',
      value: 28000,
      status: 'active',
      contactPerson: 'Michael Green',
      contactEmail: 'mgreen@greengarden.com',
      contactPhone: '+1 (555) 777-8888',
      paymentTerms: 'Net 30',
    },
    {
      id: '8',
      vendorName: 'TransportPro Fleet',
      contractType: 'Transportation',
      description: 'Airport shuttle and guest transportation',
      startDate: '2024-01-01',
      endDate: '2025-12-31',
      value: 42000,
      status: 'expiring-soon',
      contactPerson: 'Sarah Thompson',
      contactEmail: 'sthompson@transportpro.com',
      contactPhone: '+1 (555) 888-9999',
      paymentTerms: 'Net 15',
    },
  ]);

  const filteredContracts = contracts.filter(contract => {
    const matchesSearch =
      contract.vendorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contract.contractType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contract.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contract.contactPerson.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter = filterStatus === 'all' || contract.status === filterStatus;

    return matchesSearch && matchesFilter;
  });

  const handleConfirmCheckout = () => {
    // هنا تحط منطق الـ checkout (API) لاحقاً
    closeModal();
  };


  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle2 className="w-4 h-4" />;
      case 'expiring-soon':
        return <Clock className="w-4 h-4" />;
      case 'expired':
        return <AlertCircle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const getStatusVariant = (status: string): 'default' | 'outline' | 'destructive' => {
    switch (status) {
      case 'active':
        return 'default';
      case 'expiring-soon':
        return 'outline';
      case 'expired':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  const stats = {
    total: contracts.length,
    active: contracts.filter(c => c.status === 'active').length,
    expiringSoon: contracts.filter(c => c.status === 'expiring-soon').length,
    expired: contracts.filter(c => c.status === 'expired').length,
    totalValue: contracts
      .filter(c => c.status === 'active' || c.status === 'expiring-soon')
      .reduce((sum, c) => sum + c.value, 0),
  };

  const isReadOnly = mode === "view";



  return (
    <div className="space-y-6">

      <Dialog open={open} onOpenChange={(v) => (v ? setOpen(true) : closeModal())}>
        <DialogContent>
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
          {(modalType === "details" || modalType === "create") && selectedContract && (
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
                  <Label>Contract Type</Label>
                  <Input
                    disabled={isReadOnly}

                    value={selectedContract.contractType}
                    onChange={(e) =>
                      setSelectedContract({ ...selectedContract, contractType: e.target.value })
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
                  <Label>Total Value</Label>
                  <Input
                    disabled={isReadOnly}

                    type="number"
                    min={0}
                    value={selectedContract.value}
                    onChange={(e) =>
                      setSelectedContract({
                        ...selectedContract,
                        value: Number(e.target.value || 0),
                      })
                    }
                  />
                </div>


              </div>

              {/* Contact Info */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Contact Person</Label>
                  <Input
                    disabled={isReadOnly}

                    value={selectedContract.contactPerson}
                    onChange={(e) =>
                      setSelectedContract({ ...selectedContract, contactPerson: e.target.value })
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

              <div className="space-y-2">
                <Label>Contact Email</Label>
                <Input
                  disabled={isReadOnly}

                  type="email"
                  value={selectedContract.contactEmail}
                  onChange={(e) =>
                    setSelectedContract({ ...selectedContract, contactEmail: e.target.value })
                  }
                />
              </div>

              {/* Payment Terms */}
              <div className="space-y-2">
                <Label>Payment Terms</Label>
                <Input
                  disabled={isReadOnly}

                  value={selectedContract.paymentTerms}
                  onChange={(e) =>
                    setSelectedContract({ ...selectedContract, paymentTerms: e.target.value })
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
                    onClick={() => {
                      if (!selectedContract) return;

                      if (
                        !selectedContract.vendorName ||
                        !selectedContract.contractType ||
                        !selectedContract.startDate ||
                        !selectedContract.endDate ||
                        selectedContract.value <= 0 ||
                        !selectedContract.contactPerson ||
                        !selectedContract.contactEmail ||
                        !selectedContract.contactPhone ||
                        !selectedContract.paymentTerms
                      
                      ) {
                        alert("Please fill all required fields");
                        return;
                      }

                      if (selectedContract.endDate < selectedContract.startDate) {
                        alert("End date must be after start date");
                        return;
                      }


                      if (modalType === "create") {
                        setContracts((prev) => [selectedContract, ...prev]);
                      } else {
                        setContracts((prev) =>
                          prev.map((c) => (c.id === selectedContract.id ? selectedContract : c))
                        );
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

          {/* RENEW */}
          {selectedContract && modalType === "renew" && (
            <div className="space-y-3 text-sm">
              <p>
                Contact to renew contract with <b>{selectedContract.vendorName}</b> (Contact: {selectedContract.contactPerson})?
              </p>
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" onClick={closeModal}>Cancel</Button>
                <Button className="flex-1" onClick={closeModal}>Confirm</Button>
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
            // setSelectedContract(emptyContract);
            setSelectedContract(makeEmptyContract());
            setModalType("create");
            setMode("edit"); // نستخدم نفس فورم التعديل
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
              <p className="text-neutral-600">Expiring Soon</p>
              <p className="text-neutral-900">{stats.expiringSoon}</p>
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
              <DollarSign className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-neutral-600">Active Value</p>
              <p className="text-neutral-900">${(stats.totalValue / 1000).toFixed(0)}k</p>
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
              variant={filterStatus === 'active' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilterStatus('active')}
            >
              Active
            </Button>
            <Button
              variant={filterStatus === 'expiring-soon' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilterStatus('expiring-soon')}
            >
              Expiring
            </Button>
            <Button
              variant={filterStatus === 'expired' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilterStatus('expired')}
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
                    <DollarSign className="w-4 h-4" />
                    <span>Contract Value</span>
                  </div>
                  <p className="text-neutral-900">${contract.value.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-neutral-600 mb-1">Payment Terms</p>
                  <p className="text-neutral-900">{contract.paymentTerms}</p>
                </div>
              </div>

              {/* Contact Info */}
              <div className="pt-4 border-t border-neutral-200">
                <p className="text-neutral-600 mb-2">Contact Person</p>
                <div className="space-y-1">
                  <p className="text-neutral-900">{contract.contactPerson}</p>
                  <p className="text-neutral-600">{contract.contactEmail}</p>
                  <p className="text-neutral-600">{contract.contactPhone}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2">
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
                  onClick={() => openModal('details', contract)}
                >
                  View Details
                </Button>

                {contract.status === 'active' && (
                  <Button
                    variant="default"
                    size="sm"
                    className="flex-1"
                    onClick={() => openModal('renew', contract)}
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
