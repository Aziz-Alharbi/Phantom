import { useState, useCallback } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { 
  Upload, 
  FileText, 
  CheckCircle, 
  AlertCircle, 
  Bed,
  Users,
  PoundSterling,
  X 
} from 'lucide-react';
import { toast } from 'sonner';
import * as pdfjsLib from "pdfjs-dist";
import "pdfjs-dist/build/pdf.worker.min.mjs";


type RoomStatus = 'available' | 'occupied' | 'maintenance' | 'reserved';
type RoomType = 'single' | 'double' | 'suite' | 'deluxe';

interface ParsedRoom {
  number: string;
  type: RoomType;
  status: RoomStatus;
  floor: number;
  price: number;
  capacity: number;
  amenities: string[];
}

interface RoomImportProps {
  onImport: (rooms: ParsedRoom[]) => void;
  onCancel: () => void;
}

export function RoomImport({ onImport, onCancel }: RoomImportProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [parsedRooms, setParsedRooms] = useState<ParsedRoom[]>([]);
  const [fileName, setFileName] = useState<string>('');
  const [error, setError] = useState<string>('');

  const parsePdfText = (text: string): ParsedRoom[] => {
    const rooms: ParsedRoom[] = [];
    const lines = text.split('\n').map(line => line.trim()).filter(Boolean);
    
    // Example parsing logic - this would be customized based on PDF format
    // Looking for patterns like: "Room 101, Single, Available, Floor 1, $99, Capacity: 1, Amenities: wifi,tv"
    const roomPattern = /room\s*(\d+)|(\d{3,4})/i;
    const typePattern = /\b(single|double|suite|deluxe)\b/i;
    const statusPattern = /\b(available|occupied|maintenance|reserved)\b/i;
    const floorPattern = /floor\s*(\d+)/i;
    const pricePattern = /\$(\d+)|price\s*:?\s*(\d+)/i;
    const capacityPattern = /capacity\s*:?\s*(\d+)|(\d+)\s*guest/i;

    let currentRoom: Partial<ParsedRoom> = {};
    
    for (const line of lines) {
      const lowerLine = line.toLowerCase();
      
      // Try to detect room number
      const roomMatch = lowerLine.match(roomPattern);
      if (roomMatch && roomMatch[1]) {
        // If we have a current room being built, save it
        if (currentRoom.number) {
          rooms.push(completeRoom(currentRoom));
          currentRoom = {};
        }
        currentRoom.number = roomMatch[1].padStart(3, '0');
      }
      
      // Detect room type
      const typeMatch = line.match(typePattern);
      if (typeMatch && typeMatch[1]) {
        currentRoom.type = typeMatch[1].toLowerCase() as RoomType;
      }
      
      // Detect status
      const statusMatch = line.match(statusPattern);
      if (statusMatch && statusMatch[1]) {
        currentRoom.status = statusMatch[1].toLowerCase() as RoomStatus;
      }
      
      // Detect floor
      const floorMatch = line.match(floorPattern);
      if (floorMatch && floorMatch[1]) {
        currentRoom.floor = parseInt(floorMatch[1]);
      }
      
      // Detect price
      const priceMatch = line.match(pricePattern);
      if (priceMatch) {
        currentRoom.price = parseInt(priceMatch[1] || priceMatch[2]);
      }
      
      // Detect capacity
      const capacityMatch = line.match(capacityPattern);
      if (capacityMatch) {
        currentRoom.capacity = parseInt(capacityMatch[1] || capacityMatch[2]);
      }
      
      // Detect amenities
      if (lowerLine.includes('amenities') || lowerLine.includes('wifi') || lowerLine.includes('tv') || lowerLine.includes('coffee')) {
        const amenities: string[] = [];
        if (lowerLine.includes('wifi')) amenities.push('wifi');
        if (lowerLine.includes('tv')) amenities.push('tv');
        if (lowerLine.includes('coffee')) amenities.push('coffee');
        currentRoom.amenities = amenities;
      }
    }
    
    // Add the last room if exists
    if (currentRoom.number) {
      rooms.push(completeRoom(currentRoom));
    }
    
    return rooms;
  };

  const completeRoom = (partial: Partial<ParsedRoom>): ParsedRoom => {
    return {
      number: partial.number || '000',
      type: partial.type || 'single',
      status: partial.status || 'available',
      floor: partial.floor || parseInt(partial.number?.charAt(0) || '1'),
      price: partial.price || 99,
      capacity: partial.capacity || (partial.type === 'suite' ? 4 : partial.type === 'double' ? 2 : 1),
      amenities: partial.amenities || ['wifi', 'tv'],
    };
  };

  const handleFile = useCallback(async (file: File) => {
    if (file.type !== 'application/pdf') {
      setError('Please upload a PDF file');
      toast.error('Invalid file type. Please upload a PDF file.');
      return;
    }

    setError('');
    setIsProcessing(true);
    setFileName(file.name);

    try {
      // Use pdf.js to parse PDF
      // const pdfjsLib = await import('pdfjs-dist');
      
      // Set worker source
      // pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      
      let fullText = '';
      
      // Extract text from all pages
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items
          .map((item: any) => item.str)
          .join(' ');
        fullText += pageText + '\n';
      }

      // Parse the extracted text
      const rooms = parsePdfText(fullText);
      
      if (rooms.length === 0) {
        setError('No rooms found in the PDF. Please ensure the PDF contains room information in a supported format.');
        toast.error('No rooms detected in the PDF');
      } else {
        setParsedRooms(rooms);
        toast.success(`Successfully parsed ${rooms.length} room${rooms.length > 1 ? 's' : ''} from PDF`);
      }
    } catch (err) {
      console.error('Error processing PDF:', err);
      setError('Failed to process PDF file. Please ensure it\'s a valid PDF with readable text.');
      toast.error('Failed to process PDF file');
    } finally {
      setIsProcessing(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFile(file);
    }
  }, [handleFile]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  }, [handleFile]);

  const handleImport = () => {
    if (parsedRooms.length > 0) {
      onImport(parsedRooms);
      toast.success(`${parsedRooms.length} room${parsedRooms.length > 1 ? 's' : ''} imported successfully!`);
    }
  };

  const removeRoom = (index: number) => {
    setParsedRooms(prev => prev.filter((_, i) => i !== index));
  };

  const getStatusColor = (status: RoomStatus) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'occupied':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'maintenance':
        return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'reserved':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      default:
        return '';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-neutral-900 mb-2">Import Rooms from PDF</h1>
          <p className="text-neutral-600">Upload a PDF file to automatically register rooms</p>
        </div>
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>

      {/* Upload Area */}
      {parsedRooms.length === 0 && (
        <Card 
          className={`p-8 transition-all ${
            isDragging 
              ? 'border-blue-500 border-2 bg-blue-50' 
              : 'border-dashed border-2'
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            {isProcessing ? (
              <>
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                <p className="text-neutral-900">Processing PDF...</p>
                <p className="text-neutral-600">Extracting room information</p>
              </>
            ) : (
              <>
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <Upload className="w-8 h-8 text-blue-600" />
                </div>
                <div>
                  <p className="text-neutral-900 mb-2">
                    Drag and drop your PDF file here
                  </p>
                  <p className="text-neutral-600">or</p>
                </div>
                <label htmlFor="file-upload">
                  <Button variant="outline" className="cursor-pointer" onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('file-upload')?.click();
                  }}>
                    <FileText className="w-4 h-4 mr-2" />
                    Browse Files
                  </Button>
                  <input
                    id="file-upload"
                    type="file"
                    accept=".pdf"
                    className="hidden"
                    onChange={handleFileInput}
                  />
                </label>
                <p className="text-neutral-500">Supports PDF files only</p>
              </>
            )}
          </div>
        </Card>
      )}

      {/* Error Display */}
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* File Info */}
      {fileName && parsedRooms.length === 0 && !isProcessing && (
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-blue-600" />
            <div className="flex-1">
              <p className="text-neutral-900">{fileName}</p>
              <p className="text-neutral-600">Ready to process</p>
            </div>
          </div>
        </Card>
      )}

      {/* Parsed Rooms Preview */}
      {parsedRooms.length > 0 && (
        <>
          <Alert>
            <CheckCircle className="h-4 w-4" />
            <AlertDescription>
              Found {parsedRooms.length} room{parsedRooms.length > 1 ? 's' : ''} in the PDF. 
              Review the information below and click "Import Rooms" to add them to your system.
            </AlertDescription>
          </Alert>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-neutral-900">Rooms to Import ({parsedRooms.length})</h2>
              <Button onClick={handleImport}>
                <CheckCircle className="w-4 h-4 mr-2" />
                Import Rooms
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {parsedRooms.map((room, index) => (
                <Card key={index} className="p-4 relative">
                  <button
                    onClick={() => removeRoom(index)}
                    className="absolute top-2 right-2 p-1 rounded-full hover:bg-neutral-100 transition-colors"
                  >
                    <X className="w-4 h-4 text-neutral-500" />
                  </button>

                  <div className="space-y-3">
                    <div className="flex items-start justify-between pr-6">
                      <div>
                        <div className="flex items-center gap-2">
                          <Bed className="w-4 h-4 text-blue-600" />
                          <p className="text-neutral-900">Room {room.number}</p>
                        </div>
                        <p className="text-neutral-600 capitalize mt-1">{room.type}</p>
                      </div>
                      <Badge variant="outline" className={getStatusColor(room.status)}>
                        {room.status}
                      </Badge>
                    </div>

                    <div className="space-y-2 text-neutral-600">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        <span>Up to {room.capacity} guest{room.capacity > 1 ? 's' : ''}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <PoundSterling className="w-4 h-4" />
                        <span>£{room.price}/night</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>Floor {room.floor}</span>
                      </div>
                      {room.amenities.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {room.amenities.map((amenity) => (
                            <Badge key={amenity} variant="secondary">
                              {amenity}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Instructions */}
      {parsedRooms.length === 0 && !isProcessing && (
        <Card className="p-6 bg-blue-50 border-blue-200">
          <h3 className="text-neutral-900 mb-3">PDF Format Guidelines</h3>
          <div className="space-y-2 text-neutral-600">
            <p>For best results, your PDF should include the following information for each room:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Room number (e.g., 101, 201, 302)</li>
              <li>Room type (single, double, suite, or deluxe)</li>
              <li>Status (available, occupied, reserved, or maintenance)</li>
              <li>Floor number</li>
              <li>Price per night</li>
              <li>Guest capacity</li>
              <li>Amenities (wifi, tv, coffee, etc.)</li>
            </ul>
            <p className="mt-3">
              <strong>Example format:</strong> "Room 101, Single, Available, Floor 1, $99, Capacity: 1, Amenities: wifi, tv"
            </p>
          </div>
        </Card>
      )}
    </div>
  );
}