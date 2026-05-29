import React, { createContext, useContext, useState } from 'react';

type RoomType = 'single' | 'double' | 'triple' | 'visit' | '';

interface BookingContextType {
  selectedRoom: RoomType;
  setSelectedRoom: (room: RoomType) => void;
  scrollToContact: () => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedRoom, setSelectedRoom] = useState<RoomType>('');

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <BookingContext.Provider value={{ selectedRoom, setSelectedRoom, scrollToContact }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};
