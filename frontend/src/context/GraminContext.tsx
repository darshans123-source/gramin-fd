import React, { createContext, useContext, useState, useEffect } from 'react';
import { Complaint, LocationHierarchy, GovernanceRole, NotificationItem, User, DocumentItem } from '../types';
import { initialComplaints, notificationsList, initialDocuments } from '../data';
import { getTranslation, Translations } from '../translations';

interface GraminContextType {
  // Location State
  location: LocationHierarchy;
  setLocation: (loc: LocationHierarchy) => void;
  gpsStatus: 'active' | 'calibrated' | 'denied' | 'idle' | 'locating';
  gpsAccuracy: number | null;
  isOnline: boolean;
  detectLocationGPS: () => Promise<void>;
  
  // User & Auth State
  user: User | null;
  isAuthenticated: boolean;
  token: string | null;
  role: GovernanceRole;
  setRole: (role: GovernanceRole) => void;
  login: (email: string, pass: string, targetRole: GovernanceRole, rememberMe?: boolean) => void;
  logout: () => void;
  registerUser: (details: Partial<User>, pass: string) => void;
  resetPassword: (email: string) => void;
  updateUserProfile: (updates: Partial<User>) => void;
  
  language: string;
  setLanguage: (lang: string) => void;
  t: Translations;

  // Sound Settings State
  soundMuted: boolean;
  setSoundMuted: (muted: boolean) => void;
  soundVolume: number;
  setSoundVolume: (vol: number) => void;

  // Complaints State
  complaints: Complaint[];
  addComplaint: (complaint: Omit<Complaint, 'id' | 'date' | 'updatedAt' | 'comments'>) => Complaint;
  updateComplaintStatus: (id: string, status: Complaint['status'], progress: number, commentText?: string, afterImage?: string) => void;
  assignWorker: (id: string, workerName: string, phone: string) => void;
  addComment: (id: string, author: string, role: string, text: string) => void;
  addFeedback: (id: string, rating: number, comment: string) => void;
  
  // Documents State
  documents: DocumentItem[];
  uploadDocument: (doc: Omit<DocumentItem, 'id' | 'uploadedDate' | 'version'>) => void;
  deleteDocument: (id: string) => void;

  // Notifications State
  notifications: NotificationItem[];
  markNotificationAsRead: (id: string) => void;
  clearNotifications: () => void;

  // Snackbar Toast
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const defaultLocation: LocationHierarchy = {
  state: 'Karnataka',
  district: 'Tumakuru',
  taluk: 'Gubbi',
  hobli: 'Kasaba Hobli',
  gramPanchayat: 'Kotehalli GP',
  village: 'Kotehalli',
  ward: 'Ward 3',
  pincode: '572216',
  landmark: 'Panchayat Bhavan Square',
  lat: 13.3152,
  lng: 76.9421,
  gpsAccuracy: 12
};

const defaultUser: User = {
  id: 'USR-2026-904',
  name: 'Arun Kumar',
  email: 'arun.kumar@karnataka.gov.in',
  phone: '+91 98765 43210',
  role: 'citizen',
  rationCard: 'KA-04-10928374',
  aadhaarLast4: '8842',
  gramPanchayat: 'Kotehalli GP',
  district: 'Tumakuru',
  village: 'Kotehalli',
  token: 'mock-jwt-token-ka-gramin-2026-xyz'
};

const GraminContext = createContext<GraminContextType | undefined>(undefined);


export const GraminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('gramin_user') || sessionStorage.getItem('gramin_user');
    return saved ? JSON.parse(saved) : defaultUser;
  });

  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('gramin_token') || sessionStorage.getItem('gramin_token') || defaultUser.token || null;
  });

  const [location, setLocation] = useState<LocationHierarchy>(() => {
    const saved = localStorage.getItem('gramin_location');
    return saved ? JSON.parse(saved) : defaultLocation;
  });

  const [role, setRole] = useState<GovernanceRole>(() => {
    const saved = localStorage.getItem('gramin_role');
    return (saved as GovernanceRole) || user?.role || 'citizen';
  });

  const [language, setLanguage] = useState<string>(() => {
    return localStorage.getItem('gramin_lang') || 'kn';
  });

  const [soundMuted, setSoundMutedState] = useState<boolean>(() => {
    return localStorage.getItem('gramin_sound_muted') === 'true';
  });

  const [soundVolume, setSoundVolumeState] = useState<number>(() => {
    const saved = localStorage.getItem('gramin_sound_vol');
    return saved ? parseFloat(saved) : 0.3;
  });

  const setSoundMuted = (muted: boolean) => {
    setSoundMutedState(muted);
    localStorage.setItem('gramin_sound_muted', String(muted));
    import('../utils/audio').then(m => m.soundFx.setMuted(muted));
  };

  const setSoundVolume = (vol: number) => {
    setSoundVolumeState(vol);
    localStorage.setItem('gramin_sound_vol', String(vol));
    import('../utils/audio').then(m => m.soundFx.setVolume(vol));
  };

  const [complaints, setComplaints] = useState<Complaint[]>(() => {
    const saved = localStorage.getItem('gramin_complaints');
    return saved ? JSON.parse(saved) : initialComplaints;
  });

  const [documents, setDocuments] = useState<DocumentItem[]>(() => {
    const saved = localStorage.getItem('gramin_documents');
    return saved ? JSON.parse(saved) : initialDocuments;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem('gramin_notifications');
    return saved ? JSON.parse(saved) : notificationsList;
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [gpsStatus, setGpsStatus] = useState<'active' | 'calibrated' | 'denied' | 'idle' | 'locating'>('idle');

  useEffect(() => {
    if (user) {
      if (localStorage.getItem('gramin_user')) {
        localStorage.setItem('gramin_user', JSON.stringify(user));
      } else {
        sessionStorage.setItem('gramin_user', JSON.stringify(user));
      }
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('gramin_documents', JSON.stringify(documents));
  }, [documents]);

  const login = (emailStr: string, _pass: string, targetRole: GovernanceRole, rememberMe = true) => {
    const mockToken = `jwt-token-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
    const loggedInUser: User = {
      id: `USR-${Math.floor(1000 + Math.random() * 9000)}`,
      name: emailStr.includes('@') ? emailStr.split('@')[0].replace('.', ' ').toUpperCase() : 'Gramin Officer',
      email: emailStr.includes('@') ? emailStr : `${emailStr}@karnataka.gov.in`,
      phone: '+91 98765 43210',
      role: targetRole,
      gramPanchayat: location.gramPanchayat || 'Kotehalli GP',
      district: location.district || 'Tumakuru',
      village: location.village || 'Kotehalli',
      token: mockToken
    };

    setUser(loggedInUser);
    setToken(mockToken);
    setRole(targetRole);

    if (rememberMe) {
      localStorage.setItem('gramin_user', JSON.stringify(loggedInUser));
      localStorage.setItem('gramin_token', mockToken);
      localStorage.setItem('gramin_role', targetRole);
    } else {
      sessionStorage.setItem('gramin_user', JSON.stringify(loggedInUser));
      sessionStorage.setItem('gramin_token', mockToken);
      localStorage.setItem('gramin_role', targetRole);
    }

    showToast(`Welcome back, ${loggedInUser.name}! Signed in as ${targetRole.replace('_', ' ').toUpperCase()}`);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('gramin_user');
    localStorage.removeItem('gramin_token');
    sessionStorage.removeItem('gramin_user');
    sessionStorage.removeItem('gramin_token');
    showToast('Successfully logged out of all active sessions.');
  };

  const registerUser = (details: Partial<User>, _pass: string) => {
    const mockToken = `jwt-token-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
    const newUser: User = {
      id: `USR-${Math.floor(1000 + Math.random() * 9000)}`,
      name: details.name || 'Resident',
      email: details.email || 'user@karnataka.gov.in',
      phone: details.phone || '+91 98765 00000',
      role: details.role || 'citizen',
      gramPanchayat: location.gramPanchayat,
      district: location.district,
      village: location.village,
      token: mockToken
    };

    setUser(newUser);
    setToken(mockToken);
    setRole(newUser.role);
    localStorage.setItem('gramin_user', JSON.stringify(newUser));
    localStorage.setItem('gramin_token', mockToken);
    localStorage.setItem('gramin_role', newUser.role);
    showToast(`Account registered successfully! Welcome to Gramin, ${newUser.name}`);
  };

  const resetPassword = (emailStr: string) => {
    showToast(`Password reset link dispatched to ${emailStr}`);
  };

  const updateUserProfile = (updates: Partial<User>) => {
    setUser(prev => {
      if (!prev) return null;
      const updated = { ...prev, ...updates };
      localStorage.setItem('gramin_user', JSON.stringify(updated));
      return updated;
    });
    showToast('Profile details updated successfully');
  };

  const uploadDocument = (doc: Omit<DocumentItem, 'id' | 'uploadedDate' | 'version'>) => {
    const newDoc: DocumentItem = {
      ...doc,
      id: `DOC-2026-${Math.floor(100 + Math.random() * 900)}`,
      uploadedDate: new Date().toISOString().split('T')[0],
      version: 'v1.0'
    };
    setDocuments(prev => [newDoc, ...prev]);
    showToast(`Document "${newDoc.title}" uploaded successfully!`);
  };

  const deleteDocument = (id: string) => {
    setDocuments(prev => prev.filter(d => d.id !== id));
    showToast('Document deleted');
  };

  const [gpsAccuracy, setGpsAccuracy] = useState<number | null>(location.gpsAccuracy || null);
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Automatic high-accuracy watchPosition live location listener
  useEffect(() => {
    if (!navigator.geolocation) return;

    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        setGpsAccuracy(Math.round(pos.coords.accuracy));
        setGpsStatus('calibrated');
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          setGpsStatus('denied');
        }
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  useEffect(() => {
    localStorage.setItem('gramin_location', JSON.stringify(location));
  }, [location]);

  useEffect(() => {
    localStorage.setItem('gramin_role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('gramin_lang', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('gramin_complaints', JSON.stringify(complaints));
  }, [complaints]);

  useEffect(() => {
    localStorage.setItem('gramin_notifications', JSON.stringify(notifications));
  }, [notifications]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const detectLocationGPS = (): Promise<void> => {
    return new Promise((resolve) => {
      if (!navigator.geolocation) {
        showToast('Geolocation API is not supported by your browser.');
        setGpsStatus('denied');
        resolve();
        return;
      }

      setGpsStatus('locating');
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude, accuracy } = position.coords;
          const roundedAccuracy = Math.round(accuracy);
          setGpsAccuracy(roundedAccuracy);
          setGpsStatus('calibrated');

          try {
            // Reverse geocoding via OpenStreetMap Nominatim
            const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`, {
              headers: { 'Accept-Language': 'en' }
            });
            const data = await res.json();

            const addr = data.address || {};
            const state = addr.state || 'Karnataka';
            const district = addr.state_district || addr.county || addr.city_district || addr.district || 'Tumakuru';
            const taluk = addr.subdistrict || addr.town || addr.municipality || addr.taluk || 'Gubbi';
            const hobli = addr.subdistrict ? `${addr.subdistrict} Hobli` : 'Kasaba Hobli';
            const village = addr.village || addr.suburb || addr.neighbourhood || addr.hamlet || 'Kotehalli';
            const gramPanchayat = `${village} GP`;
            const pincode = addr.postcode || '572216';

            const newLoc: LocationHierarchy = {
              state,
              district,
              taluk,
              hobli,
              gramPanchayat,
              village,
              ward: 'Ward 3 (GPS Active)',
              pincode,
              landmark: 'GPS Calibrated Coordinates',
              lat: latitude,
              lng: longitude,
              gpsAccuracy: roundedAccuracy
            };

            setLocation(newLoc);
            showToast(`GPS Active (±${roundedAccuracy}m): ${village}, ${district} (${pincode})`);
          } catch {
            setLocation(prev => ({
              ...prev,
              lat: latitude,
              lng: longitude,
              gpsAccuracy: roundedAccuracy
            }));
            showToast(`GPS Active (±${roundedAccuracy}m): Lat ${latitude.toFixed(4)}, Lng ${longitude.toFixed(4)}`);
          }
          resolve();
        },
        (error) => {
          setGpsStatus('denied');
          let msg = 'GPS location permission denied or timed out.';
          if (error.code === error.PERMISSION_DENIED) {
            msg = 'Location permission denied by browser. Manual selection active.';
          }
          showToast(msg);
          resolve();
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 5000 }
      );
    });
  };

  const addComplaint = (newC: Omit<Complaint, 'id' | 'date' | 'updatedAt' | 'comments'>): Complaint => {
    const randomIdNumber = Math.floor(1000 + Math.random() * 9000);
    const newId = `GR-2026-${randomIdNumber}`;
    const dateStr = new Date().toISOString().split('T')[0];
    const timeStr = new Date().toLocaleString([], { hour: '2-digit', minute: '2-digit' });

    const created: Complaint = {
      ...newC,
      id: newId,
      date: dateStr,
      updatedAt: `${dateStr} ${timeStr}`,
      comments: [
        {
          id: `c-${Date.now()}`,
          author: 'Gramin System',
          role: 'System',
          text: `Complaint submitted successfully. Ticket #${newId} assigned to ${newC.location.gramPanchayat}.`,
          timestamp: `${dateStr} ${timeStr}`
        }
      ]
    };

    setComplaints(prev => [created, ...prev]);

    const newNotif: NotificationItem = {
      id: `n-${Date.now()}`,
      title: 'New Complaint Created',
      message: `Complaint #${newId} (${newC.title}) submitted.`,
      time: 'Just now',
      type: 'complaint',
      read: false,
      link: `/track/${newId}`
    };
    setNotifications(prev => [newNotif, ...prev]);

    showToast(`Complaint #${newId} submitted successfully!`);
    return created;
  };

  const updateComplaintStatus = (id: string, status: Complaint['status'], progress: number, commentText?: string, afterImage?: string) => {
    const timeStr = new Date().toLocaleString([], { hour: '2-digit', minute: '2-digit' });
    const dateStr = new Date().toISOString().split('T')[0];

    setComplaints(prev => prev.map(c => {
      if (c.id === id) {
        const updatedComments = [...c.comments];
        if (commentText) {
          updatedComments.push({
            id: `c-${Date.now()}`,
            author: role === 'field_worker' ? 'Field Worker' : 'GP Admin',
            role: role === 'field_worker' ? 'Field Worker' : 'Officer',
            text: commentText,
            timestamp: `${dateStr} ${timeStr}`
          });
        }

        return {
          ...c,
          status,
          progress,
          updatedAt: `${dateStr} ${timeStr}`,
          afterImage: afterImage || c.afterImage,
          comments: updatedComments
        };
      }
      return c;
    }));

    showToast(`Complaint #${id} updated to ${status}`);
  };

  const assignWorker = (id: string, workerName: string, phone: string) => {
    const dateStr = new Date().toISOString().split('T')[0];
    const timeStr = new Date().toLocaleString([], { hour: '2-digit', minute: '2-digit' });

    setComplaints(prev => prev.map(c => {
      if (c.id === id) {
        return {
          ...c,
          status: 'Assigned',
          progress: 35,
          assignedWorker: {
            id: `W-${Math.floor(100 + Math.random() * 900)}`,
            name: workerName,
            designation: 'Assigned Officer / Lineman',
            department: 'Panchayat Field Operations',
            phone: phone || '+91 98450 12345'
          },
          comments: [
            ...c.comments,
            {
              id: `c-${Date.now()}`,
              author: 'GP Officer',
              role: 'GP Admin',
              text: `Assigned complaint to field officer ${workerName}.`,
              timestamp: `${dateStr} ${timeStr}`
            }
          ]
        };
      }
      return c;
    }));
    showToast(`Worker ${workerName} assigned to #${id}`);
  };

  const addComment = (id: string, author: string, authorRole: string, text: string) => {
    const dateStr = new Date().toISOString().split('T')[0];
    const timeStr = new Date().toLocaleString([], { hour: '2-digit', minute: '2-digit' });

    setComplaints(prev => prev.map(c => {
      if (c.id === id) {
        return {
          ...c,
          comments: [
            ...c.comments,
            {
              id: `c-${Date.now()}`,
              author,
              role: authorRole,
              text,
              timestamp: `${dateStr} ${timeStr}`
            }
          ]
        };
      }
      return c;
    }));
    showToast('Comment posted successfully');
  };

  const addFeedback = (id: string, rating: number, comment: string) => {
    const dateStr = new Date().toISOString().split('T')[0];
    setComplaints(prev => prev.map(c => {
      if (c.id === id) {
        return {
          ...c,
          feedback: {
            rating,
            comment,
            date: dateStr
          }
        };
      }
      return c;
    }));
    showToast('Thank you for your feedback!');
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  return (
    <GraminContext.Provider value={{
      location,
      setLocation,
      gpsStatus,
      gpsAccuracy,
      isOnline,
      detectLocationGPS,
      user,
      token,
      isAuthenticated: !!user,
      login,
      logout,
      registerUser,
      resetPassword,
      updateUserProfile,
      role,
      setRole,
      language,
      setLanguage,
      t: getTranslation(language),
      soundMuted,
      setSoundMuted,
      soundVolume,
      setSoundVolume,
      complaints,
      addComplaint,
      updateComplaintStatus,
      assignWorker,
      addComment,
      addFeedback,
      documents,
      uploadDocument,
      deleteDocument,
      notifications,
      markNotificationAsRead,
      clearNotifications,
      toastMessage,
      showToast
    }}>
      {children}



      {/* Global Toast Snackbar */}
      {toastMessage && (
        <div className="fixed top-24 right-6 z-[100] bg-slate-900 text-white px-6 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700 animate-bounce">
          <span className="text-xl">✨</span>
          <p className="text-sm font-semibold">{toastMessage}</p>
        </div>
      )}
    </GraminContext.Provider>
  );
};

export const useGramin = () => {
  const context = useContext(GraminContext);
  if (!context) {
    throw new Error('useGramin must be used within a GraminProvider');
  }
  return context;
};
