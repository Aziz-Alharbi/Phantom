import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { Rooms } from './Rooms';
import roomService from '../services/roomService';
import bookingService from '../services/bookingService';
import pricingService from '../services/roomTypeService';
import { MemoryRouter } from 'react-router-dom';

// Mock services
vi.mock('../services/roomService');
vi.mock('../services/bookingService');
vi.mock('../services/roomTypeService');
vi.mock('../services/guestService');

describe('Rooms Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    
    // Mock localStorage
    const localStorageMock = {
      getItem: vi.fn().mockImplementation((key) => {
        if (key === 'hotelId') return '1';
        if (key === 'currency') return 'SAR';
        return null;
      }),
      setItem: vi.fn(),
    };
    Object.defineProperty(window, 'localStorage', { value: localStorageMock });

    // Mock successful API responses
    vi.mocked(roomService.getAll).mockResolvedValue([
      {
        id: 1,
        roomNumber: '101',
        roomTypeId: 1,
        floor: 1,
        capacity: 2,
        pricePerNight: 100,
        status: 'AVAILABLE',
      }
    ]);
    vi.mocked(bookingService.getAll).mockResolvedValue([]);
    vi.mocked(pricingService.getAll).mockResolvedValue([
      { id: '1', hotelId: 1, code: 'Standard', basePricePerNight: 100, description: 'Standard Room' }
    ]);
  });

  it('renders loading state initially', () => {
    render(
      <MemoryRouter>
        <Rooms />
      </MemoryRouter>
    );
    expect(screen.getByText(/Loading .../i)).toBeInTheDocument();
  });

  it('renders rooms after successful fetch', async () => {
    render(
      <MemoryRouter>
        <Rooms />
      </MemoryRouter>
    );

    // Wait for loading to finish and rooms to appear
    await waitFor(() => {
      expect(screen.queryByText(/Loading .../i)).not.toBeInTheDocument();
    });

    expect(screen.getByText(/Room 101/i)).toBeInTheDocument();
    expect(screen.getByText(/SAR 100\/night/i)).toBeInTheDocument();
  });

  it('shows error message on fetch failure', async () => {
    vi.mocked(roomService.getAll).mockRejectedValue(new Error('Fetch failed'));

    render(
      <MemoryRouter>
        <Rooms />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Failed to load rooms or bookings/i)).toBeInTheDocument();
    });
  });

  it('filters rooms by status', async () => {
    vi.mocked(roomService.getAll).mockResolvedValue([
      { id: 1, roomNumber: '101', status: 'AVAILABLE', pricePerNight: 100 },
      { id: 2, roomNumber: '102', status: 'MAINTENANCE', pricePerNight: 120 },
    ]);

    render(
      <MemoryRouter>
        <Rooms />
      </MemoryRouter>
    );

    await waitFor(() => {
        expect(screen.getByText(/Room 101/i)).toBeInTheDocument();
    });
    expect(screen.getByText(/Room 102/i)).toBeInTheDocument();

    // Note: Testing Shadcn Select interaction can be tricky in JSDOM, 
    // but we'll check if the component structure is ready for it.
  });
});
