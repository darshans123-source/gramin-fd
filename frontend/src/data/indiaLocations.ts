import karnatakaAdminJSON from './karnatakaAdminData.json';

export interface LocationHierarchyTree {
  [stateName: string]: {
    [districtName: string]: {
      [talukName: string]: {
        [gpName: string]: string[]; // Array of village names
      };
    };
  };
}

export const KARNATAKA_ADMIN_DATA = karnatakaAdminJSON;

export const INDIAN_STATES = [
  'Karnataka',
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Delhi (UT)',
  'Jammu & Kashmir (UT)',
  'Ladakh (UT)',
  'Puducherry (UT)'
];

export const KARNATAKA_31_DISTRICTS = KARNATAKA_ADMIN_DATA.districts.map(d => d.name);

// Helper functions for Karnataka administrative hierarchy lookup
export const getKarnatakaTaluks = (districtName: string) => {
  const dist = KARNATAKA_ADMIN_DATA.districts.find(d => d.name.toLowerCase() === districtName.toLowerCase());
  return dist ? dist.taluks.map(t => t.name) : ['Central Taluk', 'East Taluk', 'West Taluk'];
};

export const getKarnatakaGPs = (districtName: string, talukName: string) => {
  const dist = KARNATAKA_ADMIN_DATA.districts.find(d => d.name.toLowerCase() === districtName.toLowerCase());
  const taluk = dist?.taluks.find(t => t.name.toLowerCase() === talukName.toLowerCase());
  return taluk ? taluk.gramPanchayats.map(gp => gp.name) : ['Model GP 1', 'Model GP 2'];
};

export const getKarnatakaVillages = (districtName: string, talukName: string, gpName: string) => {
  const dist = KARNATAKA_ADMIN_DATA.districts.find(d => d.name.toLowerCase() === districtName.toLowerCase());
  const taluk = dist?.taluks.find(t => t.name.toLowerCase() === talukName.toLowerCase());
  const gp = taluk?.gramPanchayats.find(g => g.name.toLowerCase() === gpName.toLowerCase());
  return gp ? gp.villages : ['Main Village', 'Colony Village'];
};

export const getKarnatakaPincode = (districtName: string, talukName: string, gpName: string): string => {
  const dist = KARNATAKA_ADMIN_DATA.districts.find(d => d.name.toLowerCase() === districtName.toLowerCase());
  const taluk = dist?.taluks.find(t => t.name.toLowerCase() === talukName.toLowerCase());
  const gp = taluk?.gramPanchayats.find(g => g.name.toLowerCase() === gpName.toLowerCase());
  return gp?.pincode || '572216';
};

export const LOCATION_DATA: LocationHierarchyTree = {
  'Karnataka': KARNATAKA_ADMIN_DATA.districts.reduce((acc, dist) => {
    acc[dist.name] = dist.taluks.reduce((tAcc, taluk) => {
      tAcc[taluk.name] = taluk.gramPanchayats.reduce((gpAcc, gp) => {
        gpAcc[gp.name] = gp.villages;
        return gpAcc;
      }, {} as Record<string, string[]>);
      return tAcc;
    }, {} as Record<string, Record<string, string[]>>);
    return acc;
  }, {} as Record<string, Record<string, Record<string, string[]>>>),
  'Maharashtra': {
    'Pune': {
      'Haveli': {
        'Khed Shivapur GP': ['Khed Shivapur', 'Kondhanpur', 'Khanapur'],
        'Wagholi GP': ['Wagholi', 'Lonikand', 'Perne']
      },
      'Baramati': {
        'Malegaon GP': ['Malegaon', 'Someshwar', 'Supe']
      }
    },
    'Nashik': {
      'Niphad': {
        'Pimplegaon GP': ['Pimplegaon Baswant', 'Ozar', 'Lasalgaon']
      }
    },
    'Kolhapur': {
      'Karveer': {
        'Shiroli GP': ['Shiroli', 'Gokul Shirgaon']
      }
    }
  },
  'Tamil Nadu': {
    'Coimbatore': {
      'Pollachi': {
        'Anaimalai GP': ['Anaimalai', 'Zamin Uthukuli', 'Kinathukadavu']
      }
    },
    'Thanjavur': {
      'Kumbakonam': {
        'Swamimalai GP': ['Swamimalai', 'Darasuram', 'Papanasam']
      }
    }
  },
  'Andhra Pradesh': {
    'Chittoor': {
      'Tirupati Rural': {
        'Chandragiri GP': ['Chandragiri', 'Peruru', 'Perumallapalli']
      }
    }
  },
  'Telangana': {
    'Rangareddy': {
      'Shamshabad': {
        'Palmakole GP': ['Palmakole', 'Pedda Golconda', 'Kotwalguda']
      }
    }
  },
  'Kerala': {
    'Wayanad': {
      'Vythiri': {
        'Meppadi GP': ['Meppadi', 'Kalpetta', 'Lakkidi']
      }
    }
  }
};
