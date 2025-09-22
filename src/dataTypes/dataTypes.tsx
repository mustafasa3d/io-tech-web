// ---------------------------------------------- start home page

// hero section
export interface HeroSlide {
  id: number;
  title: string;
  content: string;
  image: string;
  link: string;
}

// how we are section
export interface About {
  title: string;
  content: string;
  image: string;
}

export interface AboutSection {
  about: About;
}

// trip sections
export interface TripCategory {
  id: number;
  title: string;
  content?: string;
  image: string;
}

// design sections
export interface DesignYourTripData {
  title: string;
  content: string;
  image: string;
}

// LatestTrip sections
export interface LatestTrip {
  id: number;
  is_liked: boolean;
  title: string;
  content: string;
  price: string;
  date: string;
  country: TripCategory;
  image: string;
}

// visa sections
export interface VisaData {
  title: string;
  content: string;
  image: string;
}

// visa sections
export interface client {
  id: number;
  name: string;
  content: string;
  icon: string;
}
// ---------------------------------------------- end home page
