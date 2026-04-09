import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { Contracts } from './Contracts';
import contractService from '../services/contractService';
import { MemoryRouter } from 'react-router-dom';

vi.mock('../services/contractService');

describe('Contracts Component', () => {
  const mockContracts = [
    {
      id: 1,
      vendorName: 'Laundry Pro',
      contractType: 'LAUNDRY' as any,
      contactPerson: 'John Smith',
      contactEmail: 'john@laundry.com',
      contactPhone: '1234567890',
      description: 'Monthly laundry services',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      totalValue: 5000,
      status: 'ACTIVE' as any,
      hotelId: 1,
    }
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(contractService.getAll).mockResolvedValue(mockContracts);
    
    const localStorageMock = {
        getItem: vi.fn().mockReturnValue('SAR'),
        setItem: vi.fn(),
    };
    Object.defineProperty(window, 'localStorage', { value: localStorageMock });
  });

  it('renders contracts list', async () => {
    render(
      <MemoryRouter>
        <Contracts />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Laundry Pro/i)).toBeInTheDocument();
    });
    expect(screen.getAllByText(/LAUNDRY/i).length).toBeGreaterThan(0);
    // Use a regex to match the currency and value more flexibly, and check for it being present.
    expect(screen.getByText(/SAR.*5,000/i)).toBeInTheDocument();
  });

  it('filters contracts by search term', async () => {
    render(
      <MemoryRouter>
        <Contracts />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Laundry Pro/i)).toBeInTheDocument();
    });

    const searchInput = screen.getByPlaceholderText(/Search contracts/i);
    fireEvent.change(searchInput, { target: { value: 'NonExistent' } });

    expect(screen.queryByText(/Laundry Pro/i)).not.toBeInTheDocument();
    expect(screen.getByText(/No contracts found/i)).toBeInTheDocument();
  });

  it('opens create modal on "New Contract" click', async () => {
    render(
      <MemoryRouter>
        <Contracts />
      </MemoryRouter>
    );

    await waitFor(() => {
        expect(screen.getByText(/New Contract/i)).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText(/New Contract/i));
    
    expect(screen.getByText(/Create/i)).toBeInTheDocument();
  });
});
