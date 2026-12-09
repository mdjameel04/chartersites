

export type Business = {
  slug: string;
  name: string;
  tagline?: string;
  location: string;
  phone: string;
  email: string;
  gallery: string[];
  boat? : Boat
};


export type Boat =  {
name: string;
type: string; 
description: string;
lengthFt: number;
  maxGuests: number;
  engine: string;        // "Twin Yamaha 300HP"
  yearBuilt: number;
  features: string[];
  images: string[];  
}