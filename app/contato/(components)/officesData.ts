export interface Office {
  id: string;
  name: string;
  address: string;
  complement?: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export const offices: Office[] = [
  {
    id: "sp-faria-lima",
    name: "São Paulo - Faria Lima",
    address: "Av. Brigadeiro Faria Lima, 1931, Sala 1119",
    complement: "Jardim Paulistano - 01452-000",
    coordinates: {
      lat: -23.57381,
      lng: -46.68851,
    },
  },
  {
    id: "sp-cidade-jardim",
    name: "São Paulo - Cidade Jardim",
    address: "Av. Magalhães de Castro, 4800 - 13º andar - Torre Continental",
    complement: "Jardim Panorama - 05676-120",
    coordinates: {
      lat: -23.60172,
      lng: -46.69916,
    },
  },
  {
    id: "florianopolis-jurere",
    name: "Florianópolis - Jurerê",
    address: "Rua das Camboatas, 194 - Sala 03",
    complement: "88053-525",
    coordinates: {
      lat: -27.44077,
      lng: -48.49217,
    },
  },
];

export const defaultMapCenter = {
  lat: -23.5505199,
  lng: -46.6908425,
};
