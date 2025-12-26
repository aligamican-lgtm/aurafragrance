
export interface Brand {
  name: string;
  category: string;
}

export interface CategoryCard {
  title: string;
  image: string;
  link: string;
}

export interface NavItem {
  label: string;
  href: string;
  dropdown?: string[];
}
