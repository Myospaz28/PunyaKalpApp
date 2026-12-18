// import { Customer } from './auth.types';

// export type BookingStackParamList = {
//   PoojaList: undefined;

//   PackageSelection: {
//     selectedPooja: any;
//   };

//   Calendar: {
//     selectedPooja: any;
//     selectedPackage: any;
//   };

//   DevoteeDetails: {
//     selectedPooja: any;
//     selectedPackage: any;
//     selectedDate: string;
//   };

//   Payment: {
//     selectedPooja: any;
//     selectedPackage: any;
//     selectedDate: string;
//     form: any;
//     devoteeDetails: any[];
//     addedItems: any[];
//     bookingId: string;
//   };

//   BookingSuccess: {
//     bookingId: string;
//     paymentId: string;
//     amount: number;
//     selectedPooja: any;
//     selectedDate: string;
//     form: any;
//   };
// };



// import { Customer } from './auth.types';

// export type BookingStackParamList = {
//   PoojaList: undefined;

//   PackageSelection: {
//     selectedPooja: any;
//   };

//   ChadhavaSelection: {
//     selectedPooja: any;
//     selectedPackage: any;
//   };

//   Calendar: {
//     selectedPooja: any;
//     selectedPackage: any;
//   };

//   DevoteeDetails: {
//     selectedPooja: any;
//     selectedPackage: any;
//     selectedDate: string;
//     addedItems: any[];
//   };

//   Payment: {
//     selectedPooja: any;
//     selectedPackage: any;
//     selectedDate: string;
//     form: any;
//     devoteeDetails: any[];
//     addedItems: any[];
//     bookingId: string;
//   };

//   BookingSuccess: {
//     bookingId: string;
//     paymentId: string;
//     amount: number;
//     selectedPooja: any;
//     selectedDate: string;
//     form: any;
//   };
// };




// export type BookingStackParamList = {
//   PoojaList: undefined;
//   PackageSelection: { selectedPooja: any };
//   ChadhavaSelection: { selectedPooja: any; selectedPackage: any };
//   Calendar: { selectedPooja: any; selectedPackage: any };
//   DevoteeDetails: {
//     selectedPooja: any;
//     selectedPackage: any;
//     selectedDate: string;
//     addedItems: any[];
//   };
//   Payment: {
//     selectedPooja: any;
//     selectedPackage: any;
//     selectedDate: string;
//     form: any;
//     devoteeDetails: any[];
//     addedItems: any[];
//     bookingId: string;
//   };
//   AuthLogin: undefined;
//   AuthRegister: undefined;
//   BookingSuccess: {
//     bookingId: string;
//     paymentId: string;
//     amount: number;
//     selectedPooja: any;
//     selectedDate: string;
//     form: any;
//   };
// };





// export type BookingStackParamList = {
//   PoojaList: undefined;

//   // VIP Pooja List
//   VipPoojaList: undefined;

//   // VIP Pooja Details
//   VipPoojaDetail: {
//     vipPoojaId: number | string;
//   };

//   PackageSelection: {
//     selectedPooja: any;
//   };

//   ChadhavaSelection: {
//     selectedPooja: any;
//     selectedPackage: any;
//   };

//   Calendar: {
//     selectedPooja: any;
//     selectedPackage: any;
//   };

//   DevoteeDetails: {
//     selectedPooja: any;
//     selectedPackage: any;
//     selectedDate: string;
//     addedItems: any[];
//   };

//   Payment: {
//     selectedPooja: any;
//     selectedPackage: any;
//     selectedDate: string;
//     form: any;
//     devoteeDetails: any[];
//     addedItems: any[];
//     bookingId: string;
//   };

//   AuthLogin: undefined;
//   AuthRegister: undefined;

//   BookingSuccess: {
//     bookingId: string;
//     paymentId: string;
//     amount: number;
//     selectedPooja: any;
//     selectedDate: string;
//     form: any;
//   };
// };




export type BookingStackParamList = {
  PoojaList: undefined;

  // Normal Pooja booking flow
  PackageSelection: {
    selectedPooja: any;
  };

  Calendar: {
    selectedPooja: any;
    selectedPackage: any;
  };

  ChadhavaSelection: {
    selectedPooja: any;
    selectedPackage: any;
  };

  DevoteeDetails: {
    selectedPooja: any;
    selectedPackage: any;
    selectedDate: string;
    addedItems: any[];
  };

  // Separate Chadhava-only booking flow
  ChadhavaPoojaList: undefined;

  ChadhavaOnlySelection: {
    selectedPooja: any;
    selectedPackage: null;
  };

  ChadhavaDevoteeDetails: {
    selectedPooja: any;
    selectedDate: string;
    addedItems: any[];
  };

  // Darshan booking flow
  Darshan: undefined;

  // Shared payment screen for Pooja, VIP, Chadhava and Darshan
  Payment: {
    selectedPooja: any;
    selectedPackage: any | null;
    selectedDate: string;
    form: any;
    devoteeDetails: any[];
    addedItems: any[];
    bookingId: string;

    bookingType?: 'pooja' | 'vip' | 'chadhava' | 'darshan';

    // Darshan selected slot details
    darshanSlot?: {
      id: number;
      slot_date: string;
      start_time: string;
      end_time: string;
      price: number | string;
      capacity: number;
      available_seats: number;
    };
  };

  // Normal Pooja and VIP booking success
  BookingSuccess: {
    bookingId: string;
    paymentId: string;
    amount: number;
    selectedPooja: any;
    selectedDate: string;
    form: any;
  };

  // Chadhava booking success
  ChadhavaBookingSuccess: {
    bookingId: string;
    paymentId: string;
    amount: number;
    selectedPooja: any;
    selectedDate: string;
    form: any;
  };

  // VIP Pooja flow
  VipPoojaList: undefined;

  VipPoojaDetail: {
    vipPoojaId: number | string;
  };

  // Legacy nested auth routes
  AuthLogin: undefined;
  AuthRegister: undefined;
};
