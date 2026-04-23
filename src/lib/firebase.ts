import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signOut,
  onAuthStateChanged,
  type User
} from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  limit,
  Timestamp
} from 'firebase/firestore';
import { 
  getStorage, 
  ref, 
  uploadBytes, 
  getDownloadURL,
  deleteObject
} from 'firebase/storage';

const firebaseConfig = {
   apiKey: "AIzaSyBy1KRGWJEHG7njAFNrpHq5do_k1tSPyzQ",
  authDomain: "luxxy-ecommerce.firebaseapp.com",
  projectId: "luxxy-ecommerce",
  storageBucket: "luxxy-ecommerce.firebasestorage.app",
  messagingSenderId: "533047285236",
  appId: "1:533047285236:web:505f9d21dac1163d2fd5a1"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();

export type UserRole = 'admin' | 'customer_service' | 'seller' | 'buyer';

export interface UserData {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: UserRole;
  isVerified: boolean;
  phone?: string;
  address?: Address[];
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  description?: string;
  createdAt: Timestamp;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  comparePrice?: number;
  images: string[];
  videos?: string[];
  categoryId: string;
  categoryName: string;
  sellerId: string;
  sellerName: string;
  stock: number;
  sku: string;
  rating: number;
  reviewCount: number;
  tags: string[];
  variants?: ProductVariant[];
  isActive: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface ProductVariant {
  id: string;
  name: string;
  options: string[];
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  variant?: string;
  sellerId: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  buyerId: string;
  buyerName: string;
  buyerEmail: string;
  items: OrderItem[];
  subtotal: number;
  shippingCost: number;
  tax: number;
  total: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  shippingAddress: Address;
  trackingNumber?: string;
  notes?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  variant?: string;
  sellerId: string;
  sellerName: string;
}

export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'return_requested' | 'returned';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';

export interface ReturnRequest {
  id: string;
  orderId: string;
  buyerId: string;
  buyerName: string;
  items: ReturnItem[];
  reason: string;
  description: string;
  images?: string[];
  status: ReturnStatus;
  refundAmount: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface ReturnItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
}

export type ReturnStatus = 'pending' | 'approved' | 'rejected' | 'item_received' | 'refunded';

export interface SupportTicket {
  id: string;
  ticketNumber: string;
  buyerId: string;
  buyerName: string;
  buyerEmail: string;
  subject: string;
  message: string;
  category: TicketCategory;
  priority: TicketPriority;
  status: TicketStatus;
  assignedTo?: string;
  responses: TicketResponse[];
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface TicketResponse {
  id: string;
  from: string;
  fromRole: UserRole;
  message: string;
  createdAt: Timestamp;
}

export type TicketCategory = 'order' | 'product' | 'payment' | 'shipping' | 'account' | 'other';
export type TicketPriority = 'low' | 'medium' | 'high' | 'urgent';
export type TicketStatus = 'open' | 'in_progress' | 'resolved' | 'closed';

export interface Review {
  id: string;
  productId: string;
  buyerId: string;
  buyerName: string;
  buyerPhoto?: string;
  rating: number;
  title: string;
  comment: string;
  images?: string[];
  helpful: number;
  verified: boolean;
  createdAt: Timestamp;
}

export const createUserDocument = async (user: User, role: UserRole = 'buyer'): Promise<void> => {
  const userRef = doc(db, 'users', user.uid);
  const userSnap = await getDoc(userRef);
  
  if (!userSnap.exists()) {
    const userData: UserData = {
      uid: user.uid,
      email: user.email || '',
      displayName: user.displayName || user.email?.split('@')[0] || 'User',
      photoURL: user.photoURL || '',
      role,
      isVerified: user.emailVerified,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    };
    await setDoc(userRef, userData);
  }
};

export const getUserData = async (uid: string): Promise<UserData | null> => {
  const userRef = doc(db, 'users', uid);
  const userSnap = await getDoc(userRef);
  return userSnap.exists() ? userSnap.data() as UserData : null;
};

export const updateUserRole = async (uid: string, role: UserRole): Promise<void> => {
  const userRef = doc(db, 'users', uid);
  await updateDoc(userRef, { role, updatedAt: Timestamp.now() });
};

export const uploadImage = async (file: File, path: string): Promise<string> => {
  const storageRef = ref(storage, `${path}/${Date.now()}_${file.name}`);
  await uploadBytes(storageRef, file);
  return getDownloadURL(storageRef);
};

export const uploadVideo = async (file: File, path: string): Promise<string> => {
  const storageRef = ref(storage, `${path}/${Date.now()}_${file.name}`);
  await uploadBytes(storageRef, file);
  return getDownloadURL(storageRef);
};

export { 
  signInWithPopup, 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signOut,
  onAuthStateChanged,
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  Timestamp,
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject
};
