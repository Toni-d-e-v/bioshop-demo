// =============================================================================
//  ARTIKEL-DATENBANK — Yarrah-Sortiment
// =============================================================================
//  AUTOMATISCH GENERIERT aus podatci/artikeldaten_futternachbar.csv
//  durch scripts/import-yarrah.mjs.
//
//  Manuelle Änderungen werden beim nächsten Lauf überschrieben.
//  Um neue Artikel hinzuzufügen: in der CSV ergänzen oder dieses File
//  nach einem Lauf manuell anpassen.
//
//  Bilder liegen in /public/images/products/<ArtNr>.png
// =============================================================================

export type Category = "hunde" | "katzen" | "snacks";

export type Badge = "bio" | "vegan" | "glutenfrei" | "getreidefrei" | "neu";

export type NutritionItem = { label: string; value: string };

export type Product = {
  slug: string;
  artNr: string;
  name: string;
  subtitle: string | null;
  category: Category;
  subcategory: string | null;
  price: number;
  uvp: number | null;
  weight: string;
  rating: number;
  reviewCount: number;
  shortDescription: string;
  description: string;
  ingredients: string;
  additives: string | null;
  nutrition: NutritionItem[];
  feedingGuide: string | null;
  storage: string | null;
  flavor: string | null;
  arguments: string[];
  badges: Badge[];
  swatch: string;
  images: string[];
  related: string[];
};

export const products: Product[] = [
  {
    "slug": "bio-adult-huhn-800g-katze-trockenfutter-yarrah",
    "artNr": "4700010",
    "name": "Bio Adult Huhn 800g Katze Trockenfutter Yarrah",
    "subtitle": "Köstliches Trockenfutter aus Bio-Huhn und Bio Erbsen",
    "category": "katzen",
    "subcategory": "Trockenfutter",
    "price": 10.15,
    "uvp": 10.15,
    "weight": "800 g",
    "rating": 4.4,
    "reviewCount": 40,
    "shortDescription": "Neu konzipiertes Protein - Fett - Verhältnis unter Berücksichtigung der Futtermittelverordnung",
    "description": "Für alle Katzenrassen geeignet. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit für ihre Katze. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide oder GVO. Bei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen Eiweiße verwendet, um sicherzustellen, dass ihre Katze genau das bekommt, was sie braucht.",
    "ingredients": "Huhn getrocknet* (20,5%), Weizen*, Mais*, Reisprotein*, Sojabohnen*, Hühnerfett*, gelbe Erbsen*, grüne Erbsen*, Sonnenblumenkernschalen*, Bierhefe, Sojaflocken*, Mineralstoffe, MSC Fischöl¹. * = aus kontrolliert biologischem Anbau. ¹Aus einer MSC-zertifizierten nachhaltigen Fischerei. www.msc.org/de | www.msc.org/ch. 97,4% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": "Nahrungsergänzungsmittel / kg Vitamine: Vitamin A (Retinol) (IE/kg) 18000 Vitamin D3 (Cholecalciferol) (IE/kg) 1400 Vitamin E (DL-?-tocoferolacetat) (mg/kg) 325 Taurin (mg/kg) 2600 DL-methionine 970mg Spurenelemente (mg/kg) Eisen (as ferrous sulphate, monohyd.) (mg/kg) 53 Zink (as Oxide Monohydrate) (mg/kg) 67 Mangan (as manganous oxide) (mg/kg) 33 Kupfer (as cupric sulphate, pentahydrate) (mg/kg) 5,5 Selen (as sodium selenite) (mg/kg) 0,1",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "30,00 %"
      },
      {
        "label": "Rohfett",
        "value": "13,60 %"
      },
      {
        "label": "Rohasche",
        "value": "8,60 %"
      },
      {
        "label": "Rohfaser",
        "value": "2,60 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "8,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Huhn",
    "arguments": [
      "vollwertig und nährstoffreich",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4700010.png"
    ],
    "related": [
      "bio-adult-huhn-2-4kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-6kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-10kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-800g-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-2-4kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-6kg-katze-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "bio-adult-huhn-2-4kg-katze-trockenfutter-yarrah",
    "artNr": "4700034",
    "name": "Bio Adult Huhn 2,4kg Katze Trockenfutter Yarrah",
    "subtitle": "Köstliches Trockenfutter aus Bio-Huhn und Bio Erbsen",
    "category": "katzen",
    "subcategory": "Trockenfutter",
    "price": 27.59,
    "uvp": 27.59,
    "weight": "2400 g",
    "rating": 4.4,
    "reviewCount": 64,
    "shortDescription": "Neu konzipiertes Protein - Fett - Verhältnis unter Berücksichtigung der Futtermittelverordnung",
    "description": "Für alle Katzenrassen geeignet. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit für ihre Katze. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide oder GVO. Bei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen Eiweiße verwendet, um sicherzustellen, dass ihre Katze genau das bekommt, was sie braucht.",
    "ingredients": "Huhn getrocknet* (20,5%), Weizen*, Mais*, Reisprotein*, Sojabohnen*, Hühnerfett*, gelbe Erbsen*, grüne Erbsen*, Sonnenblumenkernschalen*, Bierhefe, Sojaflocken*, Mineralstoffe, MSC Fischöl¹. * = aus kontrolliert biologischem Anbau. ¹Aus einer MSC-zertifizierten nachhaltigen Fischerei. www.msc.org/de | www.msc.org/ch. 97,4% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": "Nahrungsergänzungsmittel / kg Vitamine: Vitamin A (Retinol) (IE/kg) 18000 Vitamin D3 (Cholecalciferol) (IE/kg) 1400 Vitamin E (DL-?-tocoferolacetat) (mg/kg) 325 Taurin (mg/kg) 2600 DL-methionine 970mg Spurenelemente (mg/kg) Eisen (as ferrous sulphate, monohyd.) (mg/kg) 53 Zink (as Oxide Monohydrate) (mg/kg) 67 Mangan (as manganous oxide) (mg/kg) 33 Kupfer (as cupric sulphate, pentahydrate) (mg/kg) 5,5 Selen (as sodium selenite) (mg/kg) 0,1",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "30,00 %"
      },
      {
        "label": "Rohfett",
        "value": "14,00 %"
      },
      {
        "label": "Rohasche",
        "value": "8,30 %"
      },
      {
        "label": "Rohfaser",
        "value": "2,60 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "8,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Huhn",
    "arguments": [
      "vollwertig und nährstoffreich",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4700034.png"
    ],
    "related": [
      "bio-adult-huhn-800g-katze-trockenfutter-yarrah",
      "bio-adult-huhn-6kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-10kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-800g-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-2-4kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-6kg-katze-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "bio-adult-huhn-6kg-katze-trockenfutter-yarrah",
    "artNr": "4700058",
    "name": "Bio Adult Huhn 6kg Katze Trockenfutter Yarrah",
    "subtitle": "Köstliches Trockenfutter aus Bio-Huhn und Bio Erbsen",
    "category": "katzen",
    "subcategory": "Trockenfutter",
    "price": 61.79,
    "uvp": 61.79,
    "weight": "6 kg",
    "rating": 4.4,
    "reviewCount": 88,
    "shortDescription": "Neu konzipiertes Protein - Fett - Verhältnis unter Berücksichtigung der Futtermittelverordnung",
    "description": "Für alle Katzenrassen geeignet. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit für ihre Katze. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide oder GVO. Bei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen Eiweiße verwendet, um sicherzustellen, dass ihre Katze genau das bekommt, was sie braucht.",
    "ingredients": "Huhn getrocknet* (20,5%), Weizen*, Mais*, Reisprotein*, Sojabohnen*, Hühnerfett*, gelbe Erbsen*, grüne Erbsen*, Sonnenblumenkernschalen*, Bierhefe, Sojaflocken*, Mineralstoffe, MSC Fischöl¹. * = aus kontrolliert biologischem Anbau. ¹Aus einer MSC-zertifizierten nachhaltigen Fischerei. www.msc.org/de | www.msc.org/ch. 97,4% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": "Nahrungsergänzungsmittel / kg Vitamine: Vitamin A (Retinol) (IE/kg) 18000 Vitamin D3 (Cholecalciferol) (IE/kg) 1400 Vitamin E (DL-?-tocoferolacetat) (mg/kg) 325 Taurin (mg/kg) 2600 DL-methionine 970mg Spurenelemente (mg/kg) Eisen (as ferrous sulphate, monohyd.) (mg/kg) 53 Zink (as Oxide Monohydrate) (mg/kg) 67 Mangan (as manganous oxide) (mg/kg) 33 Kupfer (as cupric sulphate, pentahydrate) (mg/kg) 5,5 Selen (as sodium selenite) (mg/kg) 0,1",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "30,00 %"
      },
      {
        "label": "Rohfett",
        "value": "14,00 %"
      },
      {
        "label": "Rohasche",
        "value": "8,30 %"
      },
      {
        "label": "Rohfaser",
        "value": "2,60 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "8,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Huhn",
    "arguments": [
      "vollwertig und nährstoffreich",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4700058.png"
    ],
    "related": [
      "bio-adult-huhn-800g-katze-trockenfutter-yarrah",
      "bio-adult-huhn-2-4kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-10kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-800g-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-2-4kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-6kg-katze-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "bio-adult-huhn-10kg-katze-trockenfutter-yarrah",
    "artNr": "4700065",
    "name": "Bio Adult Huhn 10kg Katze Trockenfutter Yarrah",
    "subtitle": "Köstliches Trockenfutter aus Bio-Huhn und Bio Erbsen",
    "category": "katzen",
    "subcategory": "Trockenfutter",
    "price": 95.85,
    "uvp": 95.85,
    "weight": "10 kg",
    "rating": 4.5,
    "reviewCount": 95,
    "shortDescription": "Neu konzipiertes Protein - Fett - Verhältnis unter Berücksichtigung der Futtermittelverordnung",
    "description": "Für alle Katzenrassen geeignet. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit für ihre Katze. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide oder GVO. Bei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen Eiweiße verwendet, um sicherzustellen, dass ihre Katze genau das bekommt, was sie braucht.",
    "ingredients": "Huhn getrocknet* (20,5%), Weizen*, Mais*, Reisprotein*, Sojabohnen*, Hühnerfett*, gelbe Erbsen*, grüne Erbsen*, Sonnenblumenkernschalen*, Bierhefe, Sojaflocken*, Mineralstoffe, MSC Fischöl¹. * = aus kontrolliert biologischem Anbau. ¹Aus einer MSC-zertifizierten nachhaltigen Fischerei. www.msc.org/de | www.msc.org/ch. 97,4% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": "Nahrungsergänzungsmittel / kg Vitamine: Vitamin A (Retinol) (IE/kg) 18000 Vitamin D3 (Cholecalciferol) (IE/kg) 1400 Vitamin E (DL-?-tocoferolacetat) (mg/kg) 325 Taurin (mg/kg) 2600 DL-methionine 970mg Spurenelemente (mg/kg) Eisen (as ferrous sulphate, monohyd.) (mg/kg) 53 Zink (as Oxide Monohydrate) (mg/kg) 67 Mangan (as manganous oxide) (mg/kg) 33 Kupfer (as cupric sulphate, pentahydrate) (mg/kg) 5,5 Selen (as sodium selenite) (mg/kg) 0,1",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "30,00 %"
      },
      {
        "label": "Rohfett",
        "value": "14,00 %"
      },
      {
        "label": "Rohasche",
        "value": "8,30 %"
      },
      {
        "label": "Rohfaser",
        "value": "2,60 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "8,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Huhn",
    "arguments": [
      "vollwertig und nährstoffreich",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4700065.png"
    ],
    "related": [
      "bio-adult-huhn-800g-katze-trockenfutter-yarrah",
      "bio-adult-huhn-2-4kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-6kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-800g-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-2-4kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-6kg-katze-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "bio-adult-huhn-und-fisch-msc-800g-katze-trockenfutter-yarrah",
    "artNr": "4700072",
    "name": "Bio Adult Huhn und Fisch (MSC) 800g Katze Trockenfutter Yarrah",
    "subtitle": "Köstliches Trockenfutter mit MSC-Hering, Bio-Huhn und Bio Erbsen",
    "category": "katzen",
    "subcategory": "Trockenfutter",
    "price": 10.15,
    "uvp": 10.15,
    "weight": "800 g",
    "rating": 4.6000000000000005,
    "reviewCount": 102,
    "shortDescription": "Der MSC Hering stammt aus einer MSC zertifizierten nachhaltigen Fischerei",
    "description": "Für alle Katzenrassen geeignet. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit für ihr Katze. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO. Bei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen Eiweiße verwendet, um sicherzustellen, dass ihre Katze genau das bekommt, was sie braucht.",
    "ingredients": "Huhn getrocknet* (19,5%), Weizen*, Mais*, Hühnerfett*, Reisprotein*, gelbe Erbsen*, Sojabohnen*, MSC Hering getrocknet¹ (4,3%), grüne Erbsen*, Lupine*, Sojaflocken*, Bierhefe, Mineralstoffe, Sonnenblumenkernschalen*. * = aus kontrolliert biologischem Anbau. ¹Aus einer MSC-zertifizierten nachhaltigen Fischerei. www.msc.org/de | www.msc.org/ch. 95,6% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": "Ergänzungsmittel / kg Nahrungsergänzungsmittel / kg Vitamine: Vitamin A (Retinol) (IE/kg) 18000 Vitamin D3 (Cholecalciferol) (IE/kg) 1400 Vitamin E (DL-?-tocoferolacetat) (mg/kg) 325 Taurin (mg/kg) 2600 Vitamin B1 (Thiamin) (mg/kg) 11,13 Vitamin B2 (Riboflavin) (mg/kg) 22,26 Vitamin B6 (Pyridoxin) (mg/kg) 12,25 Vitamin B12 (Cyanocobalimin) (mcg / kg)116,87 Spurenelemente (mg/kg) Eisen (as (II) sulphate monohydrate) (mg/kg) 53 Jod (as potassium Jod) (mg/kg)1,7 Zink (as Oxide Monohydrate) (mg/kg) 67 Mangan (as manganous oxide) (mg/kg) 33 Kupfer (as cupric sulphate, pentahydrate) (mg/kg) 5,5 Selen (as sodium selenite) (mg/kg) 0,1",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "8,50 %"
      },
      {
        "label": "Rohfett",
        "value": "4,50 %"
      },
      {
        "label": "Rohasche",
        "value": "2,00 %"
      },
      {
        "label": "Rohfaser",
        "value": "0,40 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "82,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Fisch",
    "arguments": [
      "Reich an Omega-3- und Omega-6-Fettsäuren",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4700072.png"
    ],
    "related": [
      "bio-adult-huhn-800g-katze-trockenfutter-yarrah",
      "bio-adult-huhn-2-4kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-6kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-10kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-2-4kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-6kg-katze-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "bio-adult-huhn-und-fisch-msc-2-4kg-katze-trockenfutter-yarrah",
    "artNr": "4700096",
    "name": "Bio Adult Huhn und Fisch (MSC) 2,4kg Katze Trockenfutter Yarrah",
    "subtitle": "Köstliches Trockenfutter mit MSC-Hering, Bio-Huhn und Bio Erbsen",
    "category": "katzen",
    "subcategory": "Trockenfutter",
    "price": 27.59,
    "uvp": 27.59,
    "weight": "2400 g",
    "rating": 4.6000000000000005,
    "reviewCount": 126,
    "shortDescription": "Der MSC Hering stammt aus einer MSC zertifizierten nachhaltigen Fischerei",
    "description": "Für alle Katzenrassen geeignet. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit für ihr Katze. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO. Bei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen Eiweiße verwendet, um sicherzustellen, dass ihre Katze genau das bekommt, was sie braucht.",
    "ingredients": "Huhn getrocknet* (19,5%), Weizen*, Mais*, Hühnerfett*, Reisprotein*, gelbe Erbsen*, Sojabohnen*, MSC Hering getrocknet¹ (4,3%), grüne Erbsen*, Lupine*, Sojaflocken*, Bierhefe, Mineralstoffe, Sonnenblumenkernschalen*. * = aus kontrolliert biologischem Anbau. ¹Aus einer MSC-zertifizierten nachhaltigen Fischerei. www.msc.org/de | www.msc.org/ch. 95,6% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": "Ergänzungsmittel / kg Nahrungsergänzungsmittel / kg Vitamine: Vitamin A (Retinol) (IE/kg) 18000 Vitamin D3 (Cholecalciferol) (IE/kg) 1400 Vitamin E (DL-?-tocoferolacetat) (mg/kg) 325 Taurin (mg/kg) 2600 Vitamin B1 (Thiamin) (mg/kg) 11,13 Vitamin B2 (Riboflavin) (mg/kg) 22,26 Vitamin B6 (Pyridoxin) (mg/kg) 12,25 Vitamin B12 (Cyanocobalimin) (mcg / kg)116,87 Spurenelemente (mg/kg) Eisen (as (II) sulphate monohydrate) (mg/kg) 53 Jod (as potassium Jod) (mg/kg)1,7 Zink (as Oxide Monohydrate) (mg/kg) 67 Mangan (as manganous oxide) (mg/kg) 33 Kupfer (as cupric sulphate, pentahydrate) (mg/kg) 5,5 Selen (as sodium selenite) (mg/kg) 0,1",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "30,00 %"
      },
      {
        "label": "Rohfett",
        "value": "13,60 %"
      },
      {
        "label": "Rohasche",
        "value": "8,60 %"
      },
      {
        "label": "Rohfaser",
        "value": "2,60 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "8,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Fisch",
    "arguments": [
      "Reich an Omega-3- und Omega-6-Fettsäuren",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4700096.png"
    ],
    "related": [
      "bio-adult-huhn-800g-katze-trockenfutter-yarrah",
      "bio-adult-huhn-2-4kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-6kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-10kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-800g-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-6kg-katze-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "bio-adult-huhn-und-fisch-msc-6kg-katze-trockenfutter-yarrah",
    "artNr": "4700119",
    "name": "Bio Adult Huhn und Fisch (MSC) 6kg Katze Trockenfutter Yarrah",
    "subtitle": "Köstliches Trockenfutter mit MSC-Hering, Bio-Huhn und Bio Erbsen",
    "category": "katzen",
    "subcategory": "Trockenfutter",
    "price": 61.79,
    "uvp": 61.79,
    "weight": "6 kg",
    "rating": 4.5,
    "reviewCount": 149,
    "shortDescription": "Der MSC Hering stammt aus einer MSC zertifizierten nachhaltigen Fischerei",
    "description": "Für alle Katzenrassen geeignet. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit für ihr Katze. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO. Bei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen Eiweiße verwendet, um sicherzustellen, dass ihre Katze genau das bekommt, was sie braucht.",
    "ingredients": "Huhn getrocknet* (19,5%), Weizen*, Mais*, Hühnerfett*, Reisprotein*, gelbe Erbsen*, Sojabohnen*, MSC Hering getrocknet¹ (4,3%), grüne Erbsen*, Lupine*, Sojaflocken*, Bierhefe, Mineralstoffe, Sonnenblumenkernschalen*. * = aus kontrolliert biologischem Anbau. ¹Aus einer MSC-zertifizierten nachhaltigen Fischerei. www.msc.org/de | www.msc.org/ch. 95,6% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": "Ergänzungsmittel / kg Nahrungsergänzungsmittel / kg Vitamine: Vitamin A (Retinol) (IE/kg) 18000 Vitamin D3 (Cholecalciferol) (IE/kg) 1400 Vitamin E (DL-?-tocoferolacetat) (mg/kg) 325 Taurin (mg/kg) 2600 Vitamin B1 (Thiamin) (mg/kg) 11,13 Vitamin B2 (Riboflavin) (mg/kg) 22,26 Vitamin B6 (Pyridoxin) (mg/kg) 12,25 Vitamin B12 (Cyanocobalimin) (mcg / kg)116,87 Spurenelemente (mg/kg) Eisen (as (II) sulphate monohydrate) (mg/kg) 53 Jod (as potassium Jod) (mg/kg)1,7 Zink (as Oxide Monohydrate) (mg/kg) 67 Mangan (as manganous oxide) (mg/kg) 33 Kupfer (as cupric sulphate, pentahydrate) (mg/kg) 5,5 Selen (as sodium selenite) (mg/kg) 0,1",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "30,00 %"
      },
      {
        "label": "Rohfett",
        "value": "13,60 %"
      },
      {
        "label": "Rohasche",
        "value": "8,60 %"
      },
      {
        "label": "Rohfaser",
        "value": "2,60 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "8,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Fisch",
    "arguments": [
      "Reich an Omega-3- und Omega-6-Fettsäuren",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4700119.png"
    ],
    "related": [
      "bio-adult-huhn-800g-katze-trockenfutter-yarrah",
      "bio-adult-huhn-2-4kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-6kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-10kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-800g-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-2-4kg-katze-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "bio-adult-huhn-und-fisch-msc-10kg-katze-trockenfutter-yarrah",
    "artNr": "4700126",
    "name": "Bio Adult Huhn und Fisch (MSC) 10kg Katze Trockenfutter Yarrah",
    "subtitle": "Köstliches Trockenfutter mit MSC-Hering, Bio-Huhn und Bio Erbsen",
    "category": "katzen",
    "subcategory": "Trockenfutter",
    "price": 95.85,
    "uvp": 95.85,
    "weight": "10 kg",
    "rating": 4.6000000000000005,
    "reviewCount": 156,
    "shortDescription": "Der MSC Hering stammt aus einer MSC zertifizierten nachhaltigen Fischerei",
    "description": "Für alle Katzenrassen geeignet. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit für ihr Katze. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO. Bei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen Eiweiße verwendet, um sicherzustellen, dass ihre Katze genau das bekommt, was sie braucht.",
    "ingredients": "Huhn getrocknet* (19,5%), Weizen*, Mais*, Hühnerfett*, Reisprotein*, gelbe Erbsen*, Sojabohnen*, MSC Hering getrocknet¹ (4,3%), grüne Erbsen*, Lupine*, Sojaflocken*, Bierhefe, Mineralstoffe, Sonnenblumenkernschalen*. * = aus kontrolliert biologischem Anbau. ¹Aus einer MSC-zertifizierten nachhaltigen Fischerei. www.msc.org/de | www.msc.org/ch. 95,6% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": "Ergänzungsmittel / kg Nahrungsergänzungsmittel / kg Vitamine: Vitamin A (Retinol) (IE/kg) 18000 Vitamin D3 (Cholecalciferol) (IE/kg) 1400 Vitamin E (DL-?-tocoferolacetat) (mg/kg) 325 Taurin (mg/kg) 2600 Vitamin B1 (Thiamin) (mg/kg) 11,13 Vitamin B2 (Riboflavin) (mg/kg) 22,26 Vitamin B6 (Pyridoxin) (mg/kg) 12,25 Vitamin B12 (Cyanocobalimin) (mcg / kg)116,87 Spurenelemente (mg/kg) Eisen (as (II) sulphate monohydrate) (mg/kg) 53 Jod (as potassium Jod) (mg/kg)1,7 Zink (as Oxide Monohydrate) (mg/kg) 67 Mangan (as manganous oxide) (mg/kg) 33 Kupfer (as cupric sulphate, pentahydrate) (mg/kg) 5,5 Selen (as sodium selenite) (mg/kg) 0,1",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "30,00 %"
      },
      {
        "label": "Rohfett",
        "value": "13,60 %"
      },
      {
        "label": "Rohasche",
        "value": "8,60 %"
      },
      {
        "label": "Rohfaser",
        "value": "2,60 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "8,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Fisch",
    "arguments": [
      "Reich an Omega-3- und Omega-6-Fettsäuren",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4700126.png"
    ],
    "related": [
      "bio-adult-huhn-800g-katze-trockenfutter-yarrah",
      "bio-adult-huhn-2-4kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-6kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-10kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-800g-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-2-4kg-katze-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "bio-adult-huhn-und-fisch-msc-getreidefrei-800g-katze-trockenfutter-yarrah",
    "artNr": "4700133",
    "name": "Bio Adult Huhn und Fisch (MSC) getreidefrei  800g Katze Trockenfutter Yarrah",
    "subtitle": "Köstliches, getreidefreies Trockenfutter mit Bio-Huhn und MSC Fisch",
    "category": "katzen",
    "subcategory": "Trockenfutter",
    "price": 11.19,
    "uvp": 11.19,
    "weight": "800 g",
    "rating": 4.7,
    "reviewCount": 163,
    "shortDescription": "Neu konzipiertes Protein - Fett - Verhältnis unter Berücksichtigung der Futtermittelverordnung",
    "description": "Für alle Katzenrassen geeignet. Geeignet für junge Katzen ab 6 Wochen, für Katzen, die Getreide schwer verdauen können, und, aufgrund des höheren Anteils an Proteinen und Fetten, auch für aktive Katzen. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit für ihre Katze. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO. Bei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen Eiweiße verwendet, um sicherzustellen, dass ihre Katze genau das bekommt, was sie braucht.",
    "ingredients": "Huhn getrocknet* (17,5%), Tapioka*, grüne Erbsen*, gelbe Erbsen*, Hühnerfett*, Sojabohnen*, Lupine*, Kartoffelprotein*, Sonnenblumenkernschalen*, MSC Hering getrocknet¹ (4%), Bierhefe, Mineralstoffe. * = aus kontrolliert biologischem Anbau. ¹Aus einer MSC-zertifizierten nachhaltigen Fischerei. www.msc.org/de | www.msc.org/ch. 95,9% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": "Nahrungsergänzungsmittel / kg Vitamine: Vitamin A (Retinol) (IE/kg) 18000 Vitamin D3 (Cholecalciferol) (IE/kg) 1400 Vitamin E (DL-?-tocoferolacetat) (mg/kg) 325 Taurin (mg/kg) 2600 Vitamin B1 (Thiamin) (mg/kg) 11,13 Vitamin B2 (Riboflavin) (mg/kg) 22,26 Vitamin B6 (Pyridoxin) (mg/kg) 12,25 Vitamin B12 (Cyanocobalimin) (mcg / kg 116,87 Spurenelemente (mg/kg) Eisen (as (II) sulphate monohydrate) (mg/kg) 53 Jod (as potassium Jod) (mg/kg)1,7 Zink (as Oxide Monohydrate) (mg/kg)67 Mangan (as manganous oxide) (mg/kg) 33 Kupfer (as cupric sulphate, pentahydrate) (mg/kg) 5,5 Selen (as sodium selenite) (mg/kg) 0,1",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "30,00 %"
      },
      {
        "label": "Rohfett",
        "value": "14,00 %"
      },
      {
        "label": "Rohasche",
        "value": "8,30 %"
      },
      {
        "label": "Rohfaser",
        "value": "2,60 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "8,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Fisch",
    "arguments": [
      "vollwertig und nährstoffreich",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4700133.png"
    ],
    "related": [
      "bio-adult-huhn-800g-katze-trockenfutter-yarrah",
      "bio-adult-huhn-2-4kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-6kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-10kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-800g-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-2-4kg-katze-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "bio-adult-huhn-und-fisch-msc-getreidefrei-2-4kg-katze-trockenfutter-yarrah",
    "artNr": "4700157",
    "name": "Bio Adult Huhn und Fisch (MSC) getreidefrei  2,4kg Katze Trockenfutter Yarrah",
    "subtitle": "Köstliches, getreidefreies Trockenfutter mit Bio-Huhn und MSC Fisch",
    "category": "katzen",
    "subcategory": "Trockenfutter",
    "price": 29.99,
    "uvp": 29.99,
    "weight": "2400 g",
    "rating": 4.7,
    "reviewCount": 187,
    "shortDescription": "Neu konzipiertes Protein - Fett - Verhältnis unter Berücksichtigung der Futtermittelverordnung",
    "description": "Für alle Katzenrassen geeignet. Geeignet für junge Katzen ab 6 Wochen, für Katzen, die Getreide schwer verdauen können, und, aufgrund des höheren Anteils an Proteinen und Fetten, auch für aktive Katzen. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit für ihre Katze. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO. Bei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen Eiweiße verwendet, um sicherzustellen, dass ihre Katze genau das bekommt, was sie braucht.",
    "ingredients": "Huhn getrocknet* (17,5%), Tapioka*, grüne Erbsen*, gelbe Erbsen*, Hühnerfett*, Sojabohnen*, Lupine*, Kartoffelprotein*, Sonnenblumenkernschalen*, MSC Hering getrocknet¹ (4%), Bierhefe, Mineralstoffe. * = aus kontrolliert biologischem Anbau. ¹Aus einer MSC-zertifizierten nachhaltigen Fischerei. www.msc.org/de | www.msc.org/ch. 95,9% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": "Nahrungsergänzungsmittel / kg Vitamine: Vitamin A (Retinol) (IE/kg) 18000 Vitamin D3 (Cholecalciferol) (IE/kg) 1400 Vitamin E (DL-?-tocoferolacetat) (mg/kg) 325 Taurin (mg/kg) 2600 Vitamin B1 (Thiamin) (mg/kg) 11,13 Vitamin B2 (Riboflavin) (mg/kg) 22,26 Vitamin B6 (Pyridoxin) (mg/kg) 12,25 Vitamin B12 (Cyanocobalimin) (mcg / kg 116,87 Spurenelemente (mg/kg) Eisen (as (II) sulphate monohydrate) (mg/kg) 53 Jod (as potassium Jod) (mg/kg)1,7 Zink (as Oxide Monohydrate) (mg/kg)67 Mangan (as manganous oxide) (mg/kg) 33 Kupfer (as cupric sulphate, pentahydrate) (mg/kg) 5,5 Selen (as sodium selenite) (mg/kg) 0,1",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "31,50 %"
      },
      {
        "label": "Rohfett",
        "value": "14,50 %"
      },
      {
        "label": "Rohasche",
        "value": "6,40 %"
      },
      {
        "label": "Rohfaser",
        "value": "4,30 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "8,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Huhn",
    "arguments": [
      "vollwertig und nährstoffreich",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4700157.png"
    ],
    "related": [
      "bio-adult-huhn-800g-katze-trockenfutter-yarrah",
      "bio-adult-huhn-2-4kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-6kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-10kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-800g-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-2-4kg-katze-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "bio-adult-huhn-und-fisch-msc-getreidefrei-6kg-katze-trockenfutter-yarrah",
    "artNr": "4700171",
    "name": "Bio Adult Huhn und Fisch (MSC) getreidefrei  6kg Katze Trockenfutter Yarrah",
    "subtitle": "Köstliches, getreidefreies Trockenfutter mit Bio-Huhn und MSC Fisch",
    "category": "katzen",
    "subcategory": "Trockenfutter",
    "price": 71.89,
    "uvp": 71.89,
    "weight": "6 kg",
    "rating": 4.9,
    "reviewCount": 201,
    "shortDescription": "Neu konzipiertes Protein - Fett - Verhältnis unter Berücksichtigung der Futtermittelverordnung",
    "description": "Für alle Katzenrassen geeignet. Geeignet für junge Katzen ab 6 Wochen, für Katzen, die Getreide schwer verdauen können, und, aufgrund des höheren Anteils an Proteinen und Fetten, auch für aktive Katzen. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit für ihre Katze. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO. Bei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen Eiweiße verwendet, um sicherzustellen, dass ihre Katze genau das bekommt, was sie braucht.",
    "ingredients": "Huhn getrocknet* (17,5%), Tapioka*, grüne Erbsen*, gelbe Erbsen*, Hühnerfett*, Sojabohnen*, Lupine*, Kartoffelprotein*, Sonnenblumenkernschalen*, MSC Hering getrocknet¹ (4%), Bierhefe, Mineralstoffe. * = aus kontrolliert biologischem Anbau. ¹Aus einer MSC-zertifizierten nachhaltigen Fischerei. www.msc.org/de | www.msc.org/ch. 95,9% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": "Nahrungsergänzungsmittel / kg Vitamine: Vitamin A (Retinol) (IE/kg) 18000 Vitamin D3 (Cholecalciferol) (IE/kg) 1400 Vitamin E (DL-?-tocoferolacetat) (mg/kg) 325 Taurin (mg/kg) 2600 Vitamin B1 (Thiamin) (mg/kg) 11,13 Vitamin B2 (Riboflavin) (mg/kg) 22,26 Vitamin B6 (Pyridoxin) (mg/kg) 12,25 Vitamin B12 (Cyanocobalimin) (mcg / kg 116,87 Spurenelemente (mg/kg) Eisen (as (II) sulphate monohydrate) (mg/kg) 53 Jod (as potassium Jod) (mg/kg)1,7 Zink (as Oxide Monohydrate) (mg/kg)67 Mangan (as manganous oxide) (mg/kg) 33 Kupfer (as cupric sulphate, pentahydrate) (mg/kg) 5,5 Selen (as sodium selenite) (mg/kg) 0,1",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "31,50 %"
      },
      {
        "label": "Rohfett",
        "value": "14,50 %"
      },
      {
        "label": "Rohasche",
        "value": "6,40 %"
      },
      {
        "label": "Rohfaser",
        "value": "4,30 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "8,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Fisch",
    "arguments": [
      "vollwertig und nährstoffreich",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4700171.png"
    ],
    "related": [
      "bio-adult-huhn-800g-katze-trockenfutter-yarrah",
      "bio-adult-huhn-2-4kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-6kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-10kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-800g-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-2-4kg-katze-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "bio-adult-huhn-und-fisch-msc-getreidefrei-10kg-katze-trockenfutter-yarrah",
    "artNr": "4700188",
    "name": "Bio Adult Huhn und Fisch (MSC) getreidefrei  10kg Katze Trockenfutter Yarrah",
    "subtitle": "Köstliches, getreidefreies Trockenfutter mit Bio-Huhn und MSC Fisch",
    "category": "katzen",
    "subcategory": "Trockenfutter",
    "price": 106.49,
    "uvp": 106.49,
    "weight": "10 kg",
    "rating": 4.800000000000001,
    "reviewCount": 218,
    "shortDescription": "Neu konzipiertes Protein - Fett - Verhältnis unter Berücksichtigung der Futtermittelverordnung",
    "description": "Für alle Katzenrassen geeignet. Geeignet für junge Katzen ab 6 Wochen, für Katzen, die Getreide schwer verdauen können, und, aufgrund des höheren Anteils an Proteinen und Fetten, auch für aktive Katzen. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit für ihre Katze. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO. Bei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen Eiweiße verwendet, um sicherzustellen, dass ihre Katze genau das bekommt, was sie braucht.",
    "ingredients": "Huhn getrocknet* (17,5%), Tapioka*, grüne Erbsen*, gelbe Erbsen*, Hühnerfett*, Sojabohnen*, Lupine*, Kartoffelprotein*, Sonnenblumenkernschalen*, MSC Hering getrocknet¹ (4%), Bierhefe, Mineralstoffe. * = aus kontrolliert biologischem Anbau. ¹Aus einer MSC-zertifizierten nachhaltigen Fischerei. www.msc.org/de | www.msc.org/ch. 95,9% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": "Nahrungsergänzungsmittel / kg Vitamine: Vitamin A (Retinol) (IE/kg) 18000 Vitamin D3 (Cholecalciferol) (IE/kg) 1400 Vitamin E (DL-?-tocoferolacetat) (mg/kg) 325 Taurin (mg/kg) 2600 Vitamin B1 (Thiamin) (mg/kg) 11,13 Vitamin B2 (Riboflavin) (mg/kg) 22,26 Vitamin B6 (Pyridoxin) (mg/kg) 12,25 Vitamin B12 (Cyanocobalimin) (mcg / kg 116,87 Spurenelemente (mg/kg) Eisen (as (II) sulphate monohydrate) (mg/kg) 53 Jod (as potassium Jod) (mg/kg)1,7 Zink (as Oxide Monohydrate) (mg/kg)67 Mangan (as manganous oxide) (mg/kg) 33 Kupfer (as cupric sulphate, pentahydrate) (mg/kg) 5,5 Selen (as sodium selenite) (mg/kg) 0,1",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "31,50 %"
      },
      {
        "label": "Rohfett",
        "value": "14,50 %"
      },
      {
        "label": "Rohasche",
        "value": "6,40 %"
      },
      {
        "label": "Rohfaser",
        "value": "4,30 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "8,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Huhn",
    "arguments": [
      "vollwertig und nährstoffreich",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4700188.png"
    ],
    "related": [
      "bio-adult-huhn-800g-katze-trockenfutter-yarrah",
      "bio-adult-huhn-2-4kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-6kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-10kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-800g-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-2-4kg-katze-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "bio-adult-sterilisierte-katzen-getreidefrei-700g-katze-trockenfutter-yarrah",
    "artNr": "4700195",
    "name": "Bio Adult sterilisierte Katzen getreidefrei 700g Katze Trockenfutter Yarrah",
    "subtitle": "Bio Katze Trockenfutter getreidefrei für sterilisierte Katze Huhn & Fisch (MSC)",
    "category": "katzen",
    "subcategory": "Trockenfutter",
    "price": 11.19,
    "uvp": 11.19,
    "weight": "700 g",
    "rating": 4.9,
    "reviewCount": 225,
    "shortDescription": "Getreidefreies Trockenfutter mit Bio-Huhn, MSC-Fisch, Erbsen, Baobab und Algen",
    "description": "Dank des niedrigeren Fettgehalts ist das Futter besonders für kastrierte und sterilisierte Katzen geeignet, die zur Fettleibigkeit neigen. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit für ihre sterilisierte Katze. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO. Bei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen Eiweiße verwendet, um sicherzustellen, dass ihre Katze genau das bekommt, was sie braucht.",
    "ingredients": "Huhn getrocknet* (18%), Tapioka*, grüne Erbsen*, gelbe Erbsen*, Sojabohnen*, Kartoffelprotein*, Sonnenblumenkernschalen*, MSC Hering getrocknet¹ (4,5%), Baobab*, Hühnerfett*, Bierhefe, Mineralstoffe, Meeresalgen getrocknet*. * = aus kontrolliert biologischem Anbau. ¹Aus einer MSC-zertifizierten nachhaltigen Fischerei. www.msc.org/de | www.msc.org/ch. 95,4% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": "Zusatzstoffe Vitamin A (retinol) (IE/kg)18000 Vitamin B1 (mg/kg)11,13 Vitamin B2 (mg/kg)22,26 Vitamin B6 (mg/kg)12,25 Vitamin B12(mcg/kg) 116,87 Vitamin D3 (IE/kg) 1400 Vitamin E / Vitamine E / Vitamina E (mg/kg) 325 Taurin (mg/kg) 2600 DL-Methionin 1870 Spurenelemente Jod (mg/kg)1,7 Mangan (mg/kg)33 Eisen (mg/kg)53 Kupfer (mg/kg)5,5 Zink (mg/kg)67 Selenium (mg/kg)0,1",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "31,50 %"
      },
      {
        "label": "Rohfett",
        "value": "14,50 %"
      },
      {
        "label": "Rohasche",
        "value": "6,40 %"
      },
      {
        "label": "Rohfaser",
        "value": "4,30 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "8,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Huhn",
    "arguments": [
      "vollwertig und nährstoffreich",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4700195.png"
    ],
    "related": [
      "bio-adult-huhn-800g-katze-trockenfutter-yarrah",
      "bio-adult-huhn-2-4kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-6kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-10kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-800g-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-2-4kg-katze-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "bio-adult-sterilisierte-katzen-getreidefrei-2kg-katze-trockenfutter-yarrah",
    "artNr": "4700218",
    "name": "Bio Adult sterilisierte Katzen getreidefrei 2kg Katze Trockenfutter Yarrah",
    "subtitle": "Bio Katze Trockenfutter getreidefrei für sterilisierte Katze Huhn & Fisch (MSC)",
    "category": "katzen",
    "subcategory": "Trockenfutter",
    "price": 30.29,
    "uvp": 30.29,
    "weight": "2 kg",
    "rating": 4.800000000000001,
    "reviewCount": 248,
    "shortDescription": "Getreidefreies Trockenfutter mit Bio-Huhn, MSC-Fisch, Erbsen, Baobab und Algen",
    "description": "Dank des niedrigeren Fettgehalts ist das Futter besonders für kastrierte und sterilisierte Katzen geeignet, die zur Fettleibigkeit neigen. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit für ihre sterilisierte Katze. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO. Bei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen Eiweiße verwendet, um sicherzustellen, dass ihre Katze genau das bekommt, was sie braucht.",
    "ingredients": "Huhn getrocknet* (18%), Tapioka*, grüne Erbsen*, gelbe Erbsen*, Sojabohnen*, Kartoffelprotein*, Sonnenblumenkernschalen*, MSC Hering getrocknet¹ (4,5%), Baobab*, Hühnerfett*, Bierhefe, Mineralstoffe, Meeresalgen getrocknet*. * = aus kontrolliert biologischem Anbau. ¹Aus einer MSC-zertifizierten nachhaltigen Fischerei. www.msc.org/de | www.msc.org/ch. 95,4% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": "Zusatzstoffe Vitamin A (retinol) (IE/kg)18000 Vitamin B1 (mg/kg)11,13 Vitamin B2 (mg/kg)22,26 Vitamin B6 (mg/kg)12,25 Vitamin B12(mcg/kg) 116,87 Vitamin D3 (IE/kg) 1400 Vitamin E / Vitamine E / Vitamina E (mg/kg) 325 Taurin (mg/kg) 2600 DL-Methionin 1870 Spurenelemente Jod (mg/kg)1,7 Mangan (mg/kg)33 Eisen (mg/kg)53 Kupfer (mg/kg)5,5 Zink (mg/kg)67 Selenium (mg/kg)0,1",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "32,30 %"
      },
      {
        "label": "Rohfett",
        "value": "10,60 %"
      },
      {
        "label": "Rohasche",
        "value": "6,70 %"
      },
      {
        "label": "Rohfaser",
        "value": "3,90 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "8,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Huhn",
    "arguments": [
      "vollwertig und nährstoffreich",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4700218.png"
    ],
    "related": [
      "bio-adult-huhn-800g-katze-trockenfutter-yarrah",
      "bio-adult-huhn-2-4kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-6kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-10kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-800g-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-2-4kg-katze-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "bio-huhn-2kg-hund-trockenfutter-yarrah",
    "artNr": "4700232",
    "name": "Bio Huhn 2kg Hund Trockenfutter Yarrah",
    "subtitle": "Bio Trockenfutter Huhn für erwachsene Hunde",
    "category": "hunde",
    "subcategory": "Trockenfutter",
    "price": 19.69,
    "uvp": 19.69,
    "weight": "2 kg",
    "rating": 4.4,
    "reviewCount": 262,
    "shortDescription": "Trockenfutter mit Bio-Hühnchen, MSC-Fisch, Erbsen und Baobab.",
    "description": "Für mittelgroße und große erwachsene Hunde geeignet. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit für ihren Hund. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide oder GVO und mit den am leichtesten verdaulichen Eiweißen, um sicherzustellen, dass ihr Hund genau das bekommt, was er braucht.",
    "ingredients": "Huhn getrocknet* (18%), Hafer*, Mais*, Weizen*, Hühnerfett*, Reisprotein*, Sojaflocken*, Erbsen*, MSC Hering getrocknet¹, hydrolysierte leber*, Baobab*, Sonnenblumenkernschalen*, Bierhefe, Mineralstoffe, MSC Fischöl¹. * = aus kontrolliert biologischem Anbau. ¹Aus einer MSC-zertifizierten nachhaltigen Fischerei. www.msc.org/de | www.msc.org/ch. 96,9% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": "Futtermittelergänzungsmittel / kg Vitamin A (as Retinyl acetate) (IE/kg) 18000 Vitamin D3 (Cholecalciferol) (IE/kg) 1800 Vitamin E (DL- ?  tocopheryl-acetate) (mg/kg) 195 Supurenelemente: Jod (as Calcium Iodate Anhydrous) (mg/kg) 1,5 Mangan (as manganous oxide) (mg/kg) 34 Eisen (as ferrous sulphate, monohydrate) (mg/kg)51 Kupfer (as Cupric sulphate, pentahydrate) (mg/kg) 10 Zink (as Sulphate Monohydrate) (mg/kg) 108 Selen (as sodium selenite) (mg/kg) 0,1",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "32,30 %"
      },
      {
        "label": "Rohfett",
        "value": "10,60 %"
      },
      {
        "label": "Rohasche",
        "value": "6,70 %"
      },
      {
        "label": "Rohfaser",
        "value": "3,90 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "8,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Huhn",
    "arguments": [
      "Schmackhaftes Basisfutter für alle erwachsenen Hunde",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4700232.png"
    ],
    "related": [
      "bio-huhn-5kg-hund-trockenfutter-yarrah",
      "bio-huhn-10kg-hund-trockenfutter-yarrah",
      "bio-huhn-15kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-2kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-10kg-hund-trockenfutter-yarrah",
      "welpen-2kg-bio-hund-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "bio-huhn-5kg-hund-trockenfutter-yarrah",
    "artNr": "4700256",
    "name": "Bio Huhn 5kg Hund Trockenfutter Yarrah",
    "subtitle": "Bio Trockenfutter Huhn für erwachsene Hunde",
    "category": "hunde",
    "subcategory": "Trockenfutter",
    "price": 44.39,
    "uvp": 44.39,
    "weight": "5 kg",
    "rating": 4.4,
    "reviewCount": 36,
    "shortDescription": "Trockenfutter mit Bio-Hühnchen, MSC-Fisch, Erbsen und Baobab.",
    "description": "Für mittelgroße und große erwachsene Hunde geeignet. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit für ihren Hund. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide oder GVO und mit den am leichtesten verdaulichen Eiweißen, um sicherzustellen, dass ihr Hund genau das bekommt, was er braucht.",
    "ingredients": "Huhn getrocknet* (18%), Hafer*, Mais*, Weizen*, Hühnerfett*, Reisprotein*, Sojaflocken*, Erbsen*, MSC Hering getrocknet¹, hydrolysierte leber*, Baobab*, Sonnenblumenkernschalen*, Bierhefe, Mineralstoffe, MSC Fischöl¹. * = aus kontrolliert biologischem Anbau. ¹Aus einer MSC-zertifizierten nachhaltigen Fischerei. www.msc.org/de | www.msc.org/ch. 96,9% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": "Futtermittelergänzungsmittel / kg Vitamin A (as Retinyl acetate) (IE/kg) 18000 Vitamin D3 (Cholecalciferol) (IE/kg) 1800 Vitamin E (DL- ?  tocopheryl-acetate) (mg/kg) 195 Supurenelemente: Jod (as Calcium Iodate Anhydrous) (mg/kg) 1,5 Mangan (as manganous oxide) (mg/kg) 34 Eisen (as ferrous sulphate, monohydrate) (mg/kg)51 Kupfer (as Cupric sulphate, pentahydrate) (mg/kg) 10 Zink (as Sulphate Monohydrate) (mg/kg) 108 Selen (as sodium selenite) (mg/kg) 0,1",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "25,00 %"
      },
      {
        "label": "Rohfett",
        "value": "12,70 %"
      },
      {
        "label": "Rohasche",
        "value": "7,20 %"
      },
      {
        "label": "Rohfaser",
        "value": "4,20 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Huhn",
    "arguments": [
      "Schmackhaftes Basisfutter für alle erwachsenen Hunde",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4700256.png"
    ],
    "related": [
      "bio-huhn-2kg-hund-trockenfutter-yarrah",
      "bio-huhn-10kg-hund-trockenfutter-yarrah",
      "bio-huhn-15kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-2kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-10kg-hund-trockenfutter-yarrah",
      "welpen-2kg-bio-hund-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "bio-huhn-10kg-hund-trockenfutter-yarrah",
    "artNr": "4700263",
    "name": "Bio Huhn 10kg Hund Trockenfutter Yarrah",
    "subtitle": "Bio Trockenfutter Huhn für erwachsene Hunde",
    "category": "hunde",
    "subcategory": "Trockenfutter",
    "price": 74.59,
    "uvp": 74.59,
    "weight": "10 kg",
    "rating": 4.5,
    "reviewCount": 43,
    "shortDescription": "Trockenfutter mit Bio-Hühnchen, MSC-Fisch, Erbsen und Baobab.",
    "description": "Für mittelgroße und große erwachsene Hunde geeignet. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit für ihren Hund. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide oder GVO und mit den am leichtesten verdaulichen Eiweißen, um sicherzustellen, dass ihr Hund genau das bekommt, was er braucht.",
    "ingredients": "Huhn getrocknet* (18%), Hafer*, Mais*, Weizen*, Hühnerfett*, Reisprotein*, Sojaflocken*, Erbsen*, MSC Hering getrocknet¹, hydrolysierte leber*, Baobab*, Sonnenblumenkernschalen*, Bierhefe, Mineralstoffe, MSC Fischöl¹. * = aus kontrolliert biologischem Anbau. ¹Aus einer MSC-zertifizierten nachhaltigen Fischerei. www.msc.org/de | www.msc.org/ch. 96,9% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": "Futtermittelergänzungsmittel / kg Vitamin A (as Retinyl acetate) (IE/kg) 18000 Vitamin D3 (Cholecalciferol) (IE/kg) 1800 Vitamin E (DL- ?  tocopheryl-acetate) (mg/kg) 195 Supurenelemente: Jod (as Calcium Iodate Anhydrous) (mg/kg) 1,5 Mangan (as manganous oxide) (mg/kg) 34 Eisen (as ferrous sulphate, monohydrate) (mg/kg)51 Kupfer (as Cupric sulphate, pentahydrate) (mg/kg) 10 Zink (as Sulphate Monohydrate) (mg/kg) 108 Selen (as sodium selenite) (mg/kg) 0,1",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "25,00 %"
      },
      {
        "label": "Rohfett",
        "value": "12,70 %"
      },
      {
        "label": "Rohasche",
        "value": "7,20 %"
      },
      {
        "label": "Rohfaser",
        "value": "4,20 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Huhn",
    "arguments": [
      "Schmackhaftes Basisfutter für alle erwachsenen Hunde",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4700263.png"
    ],
    "related": [
      "bio-huhn-2kg-hund-trockenfutter-yarrah",
      "bio-huhn-5kg-hund-trockenfutter-yarrah",
      "bio-huhn-15kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-2kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-10kg-hund-trockenfutter-yarrah",
      "welpen-2kg-bio-hund-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "bio-huhn-15kg-hund-trockenfutter-yarrah",
    "artNr": "4700270",
    "name": "Bio Huhn 15kg Hund Trockenfutter Yarrah",
    "subtitle": "Bio Trockenfutter Huhn für erwachsene Hunde",
    "category": "hunde",
    "subcategory": "Trockenfutter",
    "price": 106.49,
    "uvp": 106.49,
    "weight": "15 kg",
    "rating": 4.6000000000000005,
    "reviewCount": 50,
    "shortDescription": "Trockenfutter mit Bio-Hühnchen, MSC-Fisch, Erbsen und Baobab.",
    "description": "Für mittelgroße und große erwachsene Hunde geeignet. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit für ihren Hund. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide oder GVO und mit den am leichtesten verdaulichen Eiweißen, um sicherzustellen, dass ihr Hund genau das bekommt, was er braucht.",
    "ingredients": "Huhn getrocknet* (18%), Hafer*, Mais*, Weizen*, Hühnerfett*, Reisprotein*, Sojaflocken*, Erbsen*, MSC Hering getrocknet¹, hydrolysierte leber*, Baobab*, Sonnenblumenkernschalen*, Bierhefe, Mineralstoffe, MSC Fischöl¹. * = aus kontrolliert biologischem Anbau. ¹Aus einer MSC-zertifizierten nachhaltigen Fischerei. www.msc.org/de | www.msc.org/ch. 96,9% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": "Futtermittelergänzungsmittel / kg Vitamin A (as Retinyl acetate) (IE/kg) 18000 Vitamin D3 (Cholecalciferol) (IE/kg) 1800 Vitamin E (DL- ?  tocopheryl-acetate) (mg/kg) 195 Supurenelemente: Jod (as Calcium Iodate Anhydrous) (mg/kg) 1,5 Mangan (as manganous oxide) (mg/kg) 34 Eisen (as ferrous sulphate, monohydrate) (mg/kg)51 Kupfer (as Cupric sulphate, pentahydrate) (mg/kg) 10 Zink (as Sulphate Monohydrate) (mg/kg) 108 Selen (as sodium selenite) (mg/kg) 0,1",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "25,00 %"
      },
      {
        "label": "Rohfett",
        "value": "12,70 %"
      },
      {
        "label": "Rohasche",
        "value": "7,20 %"
      },
      {
        "label": "Rohfaser",
        "value": "4,20 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Huhn",
    "arguments": [
      "Schmackhaftes Basisfutter für alle erwachsenen Hunde",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4700270.png"
    ],
    "related": [
      "bio-huhn-2kg-hund-trockenfutter-yarrah",
      "bio-huhn-5kg-hund-trockenfutter-yarrah",
      "bio-huhn-10kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-2kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-10kg-hund-trockenfutter-yarrah",
      "welpen-2kg-bio-hund-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "bio-huhn-und-fisch-getreidefrei-2kg-hund-trockenfutter-yarrah",
    "artNr": "4700287",
    "name": "Bio Huhn und Fisch Getreidefrei 2kg Hund Trockenfutter Yarrah",
    "subtitle": "Getreidefreies Trockenfutter mit Bio-Huhn, MSC-Fisch, Erbsen und Algen.",
    "category": "hunde",
    "subcategory": "Trockenfutter",
    "price": 28.79,
    "uvp": 28.79,
    "weight": "2 kg",
    "rating": 4.5,
    "reviewCount": 67,
    "shortDescription": "Leicht bekömmliches, getreidefreies Trockenfutter für Hunde",
    "description": "Für ausgewachsene Hunde aller Rassen geeignet. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit für ihren Hund. Ideal für Hunde, die Probleme mit der Verdauung von Getreide haben. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide oder GVO und mit den am leichtesten verdaulichen Eiweißen, um sicherzustellen, dass ihr Hund genau das bekommt, was er braucht.",
    "ingredients": "Huhn getrocknet* (18%), Tapioka*, grüne Erbsen*, Sonnenblumenkernschalen*, Sojaflocken*, Hühnerfett*, Lupine*, Sojabohnen*, MSC Hering getrocknet¹, Baobab*, hydrolysierte leber*, Bierhefe, Mineralstoffe, MSC Fischöl¹. * = aus kontrolliert biologischem Anbau. ¹Aus einer MSC-zertifizierten nachhaltigen Fischerei. www.msc.org/de | www.msc.org/ch. 95,9% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": "Nahrungsergänzungsmittel / kg Vitamine: Vitamin A (Retinol) (IE/kg) 18000 Vitamin D3 (Cholecalciferol) (IE/kg) 1800 Vitamin E (DL-?-tocoferolacetat) (mg/kg) 195 Spurenelemente (mg/kg) Eisen (as (II) sulphate monohydrate) (mg/kg) 51 Jod (as potassium Jod) (mg/kg)1,5 Zink (as Oxide Monohydrate) (mg/kg) 108 Mangan (as manganous oxide) (mg/kg) 34 Kupfer (as cupric sulphate, pentahydrate) (mg/kg) 10 Selen (as sodium selenite) (mg/kg) 0,1",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "22,20 %"
      },
      {
        "label": "Rohfett",
        "value": "9,80 %"
      },
      {
        "label": "Rohasche",
        "value": "8,40 %"
      },
      {
        "label": "Rohfaser",
        "value": "6,90 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "8,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Fisch",
    "arguments": [
      "nährstoffreich und schmackhaft",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4700287.png"
    ],
    "related": [
      "bio-huhn-2kg-hund-trockenfutter-yarrah",
      "bio-huhn-5kg-hund-trockenfutter-yarrah",
      "bio-huhn-10kg-hund-trockenfutter-yarrah",
      "bio-huhn-15kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-10kg-hund-trockenfutter-yarrah",
      "welpen-2kg-bio-hund-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "bio-huhn-und-fisch-getreidefrei-10kg-hund-trockenfutter-yarrah",
    "artNr": "4700300",
    "name": "Bio Huhn und Fisch Getreidefrei 10kg Hund Trockenfutter Yarrah",
    "subtitle": "Getreidefreies Trockenfutter mit Bio-Huhn, MSC-Fisch, Erbsen und Algen.",
    "category": "hunde",
    "subcategory": "Trockenfutter",
    "price": 106.49,
    "uvp": 106.49,
    "weight": "10 kg",
    "rating": 4.6000000000000005,
    "reviewCount": 80,
    "shortDescription": "Leicht bekömmliches, getreidefreies Trockenfutter für Hunde",
    "description": "Für ausgewachsene Hunde aller Rassen geeignet. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit für ihren Hund. Ideal für Hunde, die Probleme mit der Verdauung von Getreide haben. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide oder GVO und mit den am leichtesten verdaulichen Eiweißen, um sicherzustellen, dass ihr Hund genau das bekommt, was er braucht.",
    "ingredients": "Huhn getrocknet* (18%), Tapioka*, grüne Erbsen*, Sonnenblumenkernschalen*, Sojaflocken*, Hühnerfett*, Lupine*, Sojabohnen*, MSC Hering getrocknet¹, Baobab*, hydrolysierte leber*, Bierhefe, Mineralstoffe, MSC Fischöl¹. * = aus kontrolliert biologischem Anbau. ¹Aus einer MSC-zertifizierten nachhaltigen Fischerei. www.msc.org/de | www.msc.org/ch. 95,9% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": "Nahrungsergänzungsmittel / kg Vitamine: Vitamin A (Retinol) (IE/kg) 18000 Vitamin D3 (Cholecalciferol) (IE/kg) 1800 Vitamin E (DL-?-tocoferolacetat) (mg/kg) 195 Spurenelemente (mg/kg) Eisen (as (II) sulphate monohydrate) (mg/kg) 51 Jod (as potassium Jod) (mg/kg)1,5 Zink (as Oxide Monohydrate) (mg/kg) 108 Mangan (as manganous oxide) (mg/kg) 34 Kupfer (as cupric sulphate, pentahydrate) (mg/kg) 10 Selen (as sodium selenite) (mg/kg) 0,1",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "28,00 %"
      },
      {
        "label": "Rohfett",
        "value": "14,70 %"
      },
      {
        "label": "Rohasche",
        "value": "6,80 %"
      },
      {
        "label": "Rohfaser",
        "value": "5,10 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Fisch",
    "arguments": [
      "nährstoffreich und schmackhaft",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4700300.png"
    ],
    "related": [
      "bio-huhn-2kg-hund-trockenfutter-yarrah",
      "bio-huhn-5kg-hund-trockenfutter-yarrah",
      "bio-huhn-10kg-hund-trockenfutter-yarrah",
      "bio-huhn-15kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-2kg-hund-trockenfutter-yarrah",
      "welpen-2kg-bio-hund-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "welpen-2kg-bio-hund-trockenfutter-yarrah",
    "artNr": "4700317",
    "name": "Welpen 2kg Bio Hund Trockenfutter Yarrah",
    "subtitle": "Knuspriges Trockenfutter mit Bio-Hühnchen, MSC-Fisch und Erbsen.",
    "category": "hunde",
    "subcategory": "Trockenfutter",
    "price": 19.69,
    "uvp": 19.69,
    "weight": "2 kg",
    "rating": 4.5,
    "reviewCount": 97,
    "shortDescription": "Optimierte, auf Welpen abgestimmte Protein-fett Balance. Leicht verdaulich",
    "description": "Für alle Welpen geeignet. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit für ihren Welpen. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide oder GVO und mit den am leichtesten verdaulichen Eiweißen, um sicherzustellen, dass ihr Hund genau das bekommt, was er braucht.",
    "ingredients": "Huhn getrocknet* (19%), Hafer*, Mais*, Weizen*, Hühnerfett*, Reisprotein*, Sojaflocken*, MSC Hering getrocknet¹, Erbsen*, hydrolysierte leber*, Bierhefe, Sonnenblumenkernschalen*, MSC Fischöl¹, Mineralstoffe. * = aus kontrolliert biologischem Anbau. ¹Aus einer MSC-zertifizierten nachhaltigen Fischerei. www.msc.org/de | www.msc.org/ch. 97,6% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": "Vitamin A (as Retinyl acetate) (IE/kg) 18000 Vitamin D3 (Cholecalciferol) (IE/kg) 1800 Vitamin E (DL- ?  tocopheryl-acetate) (mg/kg) 195 Spurenelemente: Jod (as Calcium Iodate Anhydrous) (mg/kg) 1,5 Mangan (as manganous oxide) (mg/kg) 34 Eisen (as ferrous sulphate, monohydrate) (mg/kg)51 Kupfer (as Cupric sulphate, pentahydrate) (mg/kg) 10 Zink (as Sulphate Monohydrate) (mg/kg) 108 Selen (as sodium selenite) (mg/kg) 0,1",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "25,00 %"
      },
      {
        "label": "Rohfett",
        "value": "12,70 %"
      },
      {
        "label": "Rohasche",
        "value": "7,20 %"
      },
      {
        "label": "Rohfaser",
        "value": "4,20 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Huhn",
    "arguments": [
      "vollwertig und nährstoffreich",
      "Trockenfutter speziell für Welpen für einen gesunden Start ins Leben.",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4700317.png"
    ],
    "related": [
      "bio-huhn-2kg-hund-trockenfutter-yarrah",
      "bio-huhn-5kg-hund-trockenfutter-yarrah",
      "bio-huhn-10kg-hund-trockenfutter-yarrah",
      "bio-huhn-15kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-2kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-10kg-hund-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "senior-2kg-bio-hund-trockenfutter-yarrah",
    "artNr": "4700331",
    "name": "Senior 2kg Bio Hund Trockenfutter Yarrah",
    "subtitle": "Trockenfutter mit Bio Huhn, Hafer, Erbsen und Hagebutte",
    "category": "hunde",
    "subcategory": "Trockenfutter",
    "price": 22.39,
    "uvp": 22.39,
    "weight": "2 kg",
    "rating": 4.7,
    "reviewCount": 111,
    "shortDescription": "Geeignet für Hunde, die 7 Jahre oder älter sind",
    "description": "Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit für ihren älteren Hund. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide oder GVO und mit den am leichtesten verdaulichen Eiweißen, um sicherzustellen, dass ihr Hund genau das bekommt, was er braucht.",
    "ingredients": "Huhn getrocknet* (17,5%), Mais*, Weizen*, Hafer*, Erbsen*, Sojaflocken*, Hühnerfett*, Sonnenblumenkernschalen*, Reisprotein*, MSC Hering getrocknet¹, hydrolysierte leber*, Bierhefe, Mineralstoffe, MSC Fischöl¹, Schachtelhalm*, Teufelskralle*, Hagebutten*. * = aus kontrolliert biologischem Anbau. ¹Aus einer MSC-zertifizierten nachhaltigen Fischerei. www.msc.org/de | www.msc.org/ch. 96,9% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": "Vitamin A (IE/kg) 18.000 Vitamin D3 (IE/kg) 1.800 Vitamin E (mg/kg) 195 Spurenelemente (mg/kg) Jod (mg/kg) 1,5 Mangan (mg/kg) 34 Eisen (mg/kg) 51 Kupfer (mg/kg) 10 Zink (mg/kg) 108 Selen (mg/kg) 0,1",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "28,00 %"
      },
      {
        "label": "Rohfett",
        "value": "14,70 %"
      },
      {
        "label": "Rohasche",
        "value": "6,80 %"
      },
      {
        "label": "Rohfaser",
        "value": "5,10 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Fisch",
    "arguments": [
      "nährstoffreich und schmackhaft",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4700331.png"
    ],
    "related": [
      "bio-huhn-2kg-hund-trockenfutter-yarrah",
      "bio-huhn-5kg-hund-trockenfutter-yarrah",
      "bio-huhn-10kg-hund-trockenfutter-yarrah",
      "bio-huhn-15kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-2kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-10kg-hund-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "senior-10kg-bio-hund-trockenfutter-yarrah",
    "artNr": "4700355",
    "name": "Senior 10kg Bio Hund Trockenfutter Yarrah",
    "subtitle": "Trockenfutter mit Bio Huhn, Hafer, Erbsen und Hagebutte",
    "category": "hunde",
    "subcategory": "Trockenfutter",
    "price": 89.99,
    "uvp": 89.99,
    "weight": "10 kg",
    "rating": 4.7,
    "reviewCount": 135,
    "shortDescription": "Geeignet für Hunde, die 7 Jahre oder älter sind",
    "description": "Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit für ihren älteren Hund. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide oder GVO und mit den am leichtesten verdaulichen Eiweißen, um sicherzustellen, dass ihr Hund genau das bekommt, was er braucht.",
    "ingredients": "Huhn getrocknet* (17,5%), Mais*, Weizen*, Hafer*, Erbsen*, Sojaflocken*, Hühnerfett*, Sonnenblumenkernschalen*, Reisprotein*, MSC Hering getrocknet¹, hydrolysierte leber*, Bierhefe, Mineralstoffe, MSC Fischöl¹, Schachtelhalm*, Teufelskralle*, Hagebutten*. * = aus kontrolliert biologischem Anbau. ¹Aus einer MSC-zertifizierten nachhaltigen Fischerei. www.msc.org/de | www.msc.org/ch. 96,9% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": "Vitamin A (IE/kg) 18.000 Vitamin D3 (IE/kg) 1.800 Vitamin E (mg/kg) 195 Spurenelemente (mg/kg) Jod (mg/kg) 1,5 Mangan (mg/kg) 34 Eisen (mg/kg) 51 Kupfer (mg/kg) 10 Zink (mg/kg) 108 Selen (mg/kg) 0,1",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "25,00 %"
      },
      {
        "label": "Rohfett",
        "value": "10,00 %"
      },
      {
        "label": "Rohasche",
        "value": "6,30 %"
      },
      {
        "label": "Rohfaser",
        "value": "3,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Fisch",
    "arguments": [
      "nährstoffreich und schmackhaft",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4700355.png"
    ],
    "related": [
      "bio-huhn-2kg-hund-trockenfutter-yarrah",
      "bio-huhn-5kg-hund-trockenfutter-yarrah",
      "bio-huhn-10kg-hund-trockenfutter-yarrah",
      "bio-huhn-15kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-2kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-10kg-hund-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "bio-sensitive-mit-huhn-und-reis-2kg-hund-trockenfutter-yarrah",
    "artNr": "4700362",
    "name": "Bio Sensitive mit Huhn und Reis 2kg Hund Trockenfutter Yarrah",
    "subtitle": "Für den Ernährungssensiblen Hund",
    "category": "hunde",
    "subcategory": "Trockenfutter",
    "price": 23.99,
    "uvp": 23.99,
    "weight": "2 kg",
    "rating": 4.800000000000001,
    "reviewCount": 142,
    "shortDescription": "Die nährstoffreiche, ausgewogene Rezeptur enthält alle wichtigen Vitamine und Mineralien, die Ihr Hund für ein gesundes und aktives Leben braucht.",
    "description": "Yarrah Biologisches Hundefutter Sensitive mit Huhn ist eine glutenfreie, 100 % biologische, gesunde und bekömmliche Mahlzeit, die mit 20 % Huhn hergestellt wird. Die hochwertigen, leicht verdaulichen und allergenarmen Eiweiße (nur Huhn) und Kohlenhydrate (nur Reis) machen Yarrah Sensitive leicht verdaulich und magenfreundlich.",
    "ingredients": "Paddy Reis (66,5), Huhn getrocknet* (20%), Kartoffelprotein*, Hühnerfett*, hydrolysierte Leber*, Mineralstoffe, MSC Fischöl¹, Meeresalgen*, Spirulina*. * = aus kontrolliert biologischem Anbau. ¹Aus einer MSC-zertifizierten nachhaltigen Fischerei. www.msc.org/de | www.msc.org/ch. 99,5% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": "Zusatzstoffe:Vitamin A / Vitamine A / Vitamina A (retinol) (IE/kg) 18.000 Vitamin D3 / Vitamine D3 / Vitamina D3 (IE/kg) 1800 Vitamin E / Vitamine E / Vitamina E (mg/kg) 195 Trace elements / Spurenelemente / Sporenelementen / Oligoéléments / Oligoelementi Iodine / Jod / Jodium / Iode / Iodio (mg/kg) 1,5 Manganese / Mangan / Mangaan / Manganèse / Mangan (mg/kg)34 Iron / Eisen / Ijzer / Fer / Ferro (mg/kg) 51 Copper / Kupfer / Koper / Cuivre / Rame (mg/kg) 10 Zinc / Zink / Zinco (mg/kg) 108 Selenium / Sélénium / Selenio (mg/kg) 0,1",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "22,30 %"
      },
      {
        "label": "Rohfett",
        "value": "13,20 %"
      },
      {
        "label": "Rohasche",
        "value": "8,20 %"
      },
      {
        "label": "Rohfaser",
        "value": "6,70 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "8,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Huhn",
    "arguments": [
      "für den Ernährungssensiblen Hund",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4700362.png"
    ],
    "related": [
      "bio-huhn-2kg-hund-trockenfutter-yarrah",
      "bio-huhn-5kg-hund-trockenfutter-yarrah",
      "bio-huhn-10kg-hund-trockenfutter-yarrah",
      "bio-huhn-15kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-2kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-10kg-hund-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "bio-sensitive-mit-huhn-und-reis-10kg-hund-trockenfutter-yarrah",
    "artNr": "4700386",
    "name": "Bio Sensitive mit Huhn und Reis 10kg Hund Trockenfutter Yarrah",
    "subtitle": "Für den Ernährungssensiblen Hund",
    "category": "hunde",
    "subcategory": "Trockenfutter",
    "price": 94.99,
    "uvp": 94.99,
    "weight": "10 kg",
    "rating": 4.800000000000001,
    "reviewCount": 166,
    "shortDescription": "Die nährstoffreiche, ausgewogene Rezeptur enthält alle wichtigen Vitamine und Mineralien, die Ihr Hund für ein gesundes und aktives Leben braucht.",
    "description": "Yarrah Biologisches Hundefutter Sensitive mit Huhn ist eine glutenfreie, 100 % biologische, gesunde und bekömmliche Mahlzeit, die mit 20 % Huhn hergestellt wird. Die hochwertigen, leicht verdaulichen und allergenarmen Eiweiße (nur Huhn) und Kohlenhydrate (nur Reis) machen Yarrah Sensitive leicht verdaulich und magenfreundlich.",
    "ingredients": "Paddy Reis (66,5), Huhn getrocknet* (20%), Kartoffelprotein*, Hühnerfett*, hydrolysierte Leber*, Mineralstoffe, MSC Fischöl¹, Meeresalgen*, Spirulina*. * = aus kontrolliert biologischem Anbau. ¹Aus einer MSC-zertifizierten nachhaltigen Fischerei. www.msc.org/de | www.msc.org/ch. 99,5% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": "Zusatzstoffe:Vitamin A / Vitamine A / Vitamina A (retinol) (IE/kg) 18.000 Vitamin D3 / Vitamine D3 / Vitamina D3 (IE/kg) 1800 Vitamin E / Vitamine E / Vitamina E (mg/kg) 195 Trace elements / Spurenelemente / Sporenelementen / Oligoéléments / Oligoelementi Iodine / Jod / Jodium / Iode / Iodio (mg/kg) 1,5 Manganese / Mangan / Mangaan / Manganèse / Mangan (mg/kg)34 Iron / Eisen / Ijzer / Fer / Ferro (mg/kg) 51 Copper / Kupfer / Koper / Cuivre / Rame (mg/kg) 10 Zinc / Zink / Zinco (mg/kg) 108 Selenium / Sélénium / Selenio (mg/kg) 0,1",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "22,20 %"
      },
      {
        "label": "Rohfett",
        "value": "9,80 %"
      },
      {
        "label": "Rohasche",
        "value": "8,40 %"
      },
      {
        "label": "Rohfaser",
        "value": "6,90 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "8,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Huhn",
    "arguments": [
      "für den Ernährungssensiblen Hund",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4700386.png"
    ],
    "related": [
      "bio-huhn-2kg-hund-trockenfutter-yarrah",
      "bio-huhn-5kg-hund-trockenfutter-yarrah",
      "bio-huhn-10kg-hund-trockenfutter-yarrah",
      "bio-huhn-15kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-2kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-10kg-hund-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "bio-vega-2kg-hund-trockenfutter-yarrah",
    "artNr": "4700393",
    "name": "Bio Vega 2kg Hund Trockenfutter Yarrah",
    "subtitle": "Vegetarische Futter für den aktiven Hund",
    "category": "hunde",
    "subcategory": "Trockenfutter",
    "price": 15.99,
    "uvp": 15.99,
    "weight": "2 kg",
    "rating": 4.9,
    "reviewCount": 173,
    "shortDescription": "Diese Verpackung enthält 100% vegetarisches Trockenfutter, also weder Fleisch noch tierische Nebenprodukte.",
    "description": "Vegetarisches Trockenfutter mit biologischen Sojabohnen, Kokosöl, Lupinen und Baobab. Geeignet für ausgewachsene Hunde aller Rassen. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit für ihren Hund, hergestellt aus besten vegerarischen Zutaten. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO. Bei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen pflanzlichen Eiweiße verwendet, um sicherzustellen, dass ihr Hund genau das bekommt, was er braucht.",
    "ingredients": "Sojabohnen*, Weizen*, Mais*, Weizengrieß*, Sonnenblumenkernschalen*, Lupine*, Kokosfett*, Mineralstoffe, Bierhefe, Baobab*, Reisprotein*. * = aus kontrolliert biologischem Anbau. 96% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": "Ernährungszusatzstoffe / kg Vitamine: Vitamin A (as Retinyl acetate) (IE/kg) 20000 Vitamin D3 (IU/kg) 1800 Vitamin E (DL- ?  tocopheryl-acetate) (mg/kg) 520 Taurin (mg/kg) 1500 DL-Methionin 1750 Spurenelemente (mg/kg) Jod (as Calcium Iodate Anhydrous) (mg/kg) 1,5 Mangan (as manganous oxide) (mg/kg) 47 Eisen (as ferrous sulphate, monohydrate) (mg/kg)47 Kupfer (as Cupric sulphate, pentahydrate) (mg/kg)10 Zink (as Sulphate Monohydrate) (mg/kg) 115 Selen (as sodium selenite) (mg/kg) 0,1",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "22,30 %"
      },
      {
        "label": "Rohfett",
        "value": "14,30 %"
      },
      {
        "label": "Rohasche",
        "value": "7,70 %"
      },
      {
        "label": "Rohfaser",
        "value": "5,60 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "8,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Soja",
    "arguments": [
      "Des Weiteren versorgt die im Yarrah Vega enthaltene Weiße Lupine Ihren Hund mit essenziellen Aminosäuren.",
      "Der zugesetzte biologische Baobab macht das Trockenfutter darüber hinaus noch leckerer und ist reich an Vitamin C und Calcium.",
      "Biologisches Kokosöl ist ein zusätzlicher Energielieferant."
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4700393.png"
    ],
    "related": [
      "bio-huhn-2kg-hund-trockenfutter-yarrah",
      "bio-huhn-5kg-hund-trockenfutter-yarrah",
      "bio-huhn-10kg-hund-trockenfutter-yarrah",
      "bio-huhn-15kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-2kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-10kg-hund-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "bio-vega-10kg-hund-trockenfutter-yarrah",
    "artNr": "4700416",
    "name": "Bio Vega 10kg Hund Trockenfutter Yarrah",
    "subtitle": "Vegetarische Futter für den aktiven Hund",
    "category": "hunde",
    "subcategory": "Trockenfutter",
    "price": 72.39,
    "uvp": 72.39,
    "weight": "10 kg",
    "rating": 4.800000000000001,
    "reviewCount": 196,
    "shortDescription": "Diese Verpackung enthält 100% vegetarisches Trockenfutter, also weder Fleisch noch tierische Nebenprodukte.",
    "description": "Vegetarisches Trockenfutter mit biologischen Sojabohnen, Kokosöl, Lupinen und Baobab. Geeignet für ausgewachsene Hunde aller Rassen. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit für ihren Hund, hergestellt aus besten vegerarischen Zutaten. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO. Bei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen pflanzlichen Eiweiße verwendet, um sicherzustellen, dass ihr Hund genau das bekommt, was er braucht.",
    "ingredients": "Sojabohnen*, Weizen*, Mais*, Weizengrieß*, Sonnenblumenkernschalen*, Lupine*, Kokosfett*, Mineralstoffe, Bierhefe, Baobab*, Reisprotein*. * = aus kontrolliert biologischem Anbau. 96% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": "Ernährungszusatzstoffe / kg Vitamine: Vitamin A (as Retinyl acetate) (IE/kg) 20000 Vitamin D3 (IU/kg) 1800 Vitamin E (DL- ?  tocopheryl-acetate) (mg/kg) 520 Taurin (mg/kg) 1500 DL-Methionin 1750 Spurenelemente (mg/kg) Jod (as Calcium Iodate Anhydrous) (mg/kg) 1,5 Mangan (as manganous oxide) (mg/kg) 47 Eisen (as ferrous sulphate, monohydrate) (mg/kg)47 Kupfer (as Cupric sulphate, pentahydrate) (mg/kg)10 Zink (as Sulphate Monohydrate) (mg/kg) 115 Selen (as sodium selenite) (mg/kg) 0,1",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "22,30 %"
      },
      {
        "label": "Rohfett",
        "value": "14,30 %"
      },
      {
        "label": "Rohasche",
        "value": "7,70 %"
      },
      {
        "label": "Rohfaser",
        "value": "5,60 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "8,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Soja",
    "arguments": [
      "Des Weiteren versorgt die im Yarrah Vega enthaltene Weiße Lupine Ihren Hund mit essenziellen Aminosäuren.",
      "Der zugesetzte biologische Baobab macht das Trockenfutter darüber hinaus noch leckerer und ist reich an Vitamin C und Calcium.",
      "Biologisches Kokosöl ist ein zusätzlicher Energielieferant."
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4700416.png"
    ],
    "related": [
      "bio-huhn-2kg-hund-trockenfutter-yarrah",
      "bio-huhn-5kg-hund-trockenfutter-yarrah",
      "bio-huhn-10kg-hund-trockenfutter-yarrah",
      "bio-huhn-15kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-2kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-10kg-hund-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "bio-vega-getreidefrei-2kg-hund-trockenfutter-yarrah",
    "artNr": "4700423",
    "name": "Bio Vega Getreidefrei 2kg Hund Trockenfutter Yarrah",
    "subtitle": "Vegetarisch und Getreidefrei",
    "category": "hunde",
    "subcategory": "Trockenfutter",
    "price": 19.69,
    "uvp": 19.69,
    "weight": "2 kg",
    "rating": 4.9,
    "reviewCount": 203,
    "shortDescription": "Diese Verpackung enthält 100% vegetarisches Trockenfutter, also weder Fleisch noch tierische Nebenprodukte.",
    "description": "Vegetarisches , getreidefreies Trockenfutter mit biologischen Sojabohnen, Erbsen, Lupine, Baobab und Algen. Geeignet für ausgewachsene Hunde. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit für ihren Hund, hergestellt aus besten veganen Zutaten. Ideal für Hunde, die sowohl tierische Eiweiße als auch Getreide schlecht vertragen.Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO. Bei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen pflanzlichen Eiweiße verwendet, um sicherzustellen, dass ihr Hund genau das bekommt, was er braucht.",
    "ingredients": "Sojabohnen*, grüne Erbsen*, Tapioka*, Kokosfett*, Lupine*, Sonnenblumenkernschalen*, Mineralstoffe, Bierhefe, Baobab*, Kartoffelprotein*, Meeresalgen*. * = aus kontrolliert biologischem Anbau.",
    "additives": "Vitamin A (as Retinyl acetate) (IE/kg) 20000 Vitamin D3 (IE/kg) 1800 Vitamin E (DL- ?  tocopheryl-acetate) (mg/kg) 520 Taurin (mg/kg) 1500 L-Carnitin (mg/kg) 235 DL-Methionin, (mg/kg) 2250 Spurenelemente Jod (as Calcium Iodate Anhydrous) (mg/kg) 1,5 Mangan (as manganous oxide) (mg/kg) 47 Eisen (as ferrous sulphate, monohydrate) (mg/kg) 47 Kupfer (as Cupric sulphate, pentahydrate) (mg/kg)10 Zink (as Sulphate Monohydrate) (mg/kg) 115 Selen (as sodium selenite) (mg/kg) 0,1",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "26,20 %"
      },
      {
        "label": "Rohfett",
        "value": "16,70 %"
      },
      {
        "label": "Rohasche",
        "value": "6,70 %"
      },
      {
        "label": "Rohfaser",
        "value": "2,30 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Soja",
    "arguments": [
      "Die pflanzlichen Eiweiße in diesem Futter stammen aus Sojabohnen und Lupine",
      "Bio Futter seit 1992",
      "Aufgrund des etwas höheren Energiegehalts ist das Trockenfutter sehr gut geeignet für aktivere, vegetarisch ernährte Hunde."
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4700423.png"
    ],
    "related": [
      "bio-huhn-2kg-hund-trockenfutter-yarrah",
      "bio-huhn-5kg-hund-trockenfutter-yarrah",
      "bio-huhn-10kg-hund-trockenfutter-yarrah",
      "bio-huhn-15kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-2kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-10kg-hund-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "bio-vega-getreidefrei-10kg-hund-trockenfutter-yarrah",
    "artNr": "4700447",
    "name": "Bio Vega Getreidefrei 10kg Hund Trockenfutter Yarrah",
    "subtitle": "Vegetarisch und Getreidefrei",
    "category": "hunde",
    "subcategory": "Trockenfutter",
    "price": 84.39,
    "uvp": 84.39,
    "weight": "10 kg",
    "rating": 4.9,
    "reviewCount": 227,
    "shortDescription": "Diese Verpackung enthält 100% vegetarisches Trockenfutter, also weder Fleisch noch tierische Nebenprodukte.",
    "description": "Vegetarisches , getreidefreies Trockenfutter mit biologischen Sojabohnen, Erbsen, Lupine, Baobab und Algen. Geeignet für ausgewachsene Hunde. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit für ihren Hund, hergestellt aus besten veganen Zutaten. Ideal für Hunde, die sowohl tierische Eiweiße als auch Getreide schlecht vertragen. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO. Bei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen pflanzlichen Eiweiße verwendet, um sicherzustellen, dass ihr Hund genau das bekommt, was er braucht.",
    "ingredients": "Sojabohnen*, grüne Erbsen*, Tapioka*, Kokosfett*, Lupine*, Sonnenblumenkernschalen*, Mineralstoffe, Bierhefe, Baobab*, Kartoffelprotein*, Meeresalgen*. * = aus kontrolliert biologischem Anbau.",
    "additives": "Vitamin A (as Retinyl acetate) (IE/kg) 20000 Vitamin D3 (IE/kg) 1800 Vitamin E (DL- ?  tocopheryl-acetate) (mg/kg) 520 Taurin (mg/kg) 1500 L-Carnitin (mg/kg) 235 DL-Methionin, (mg/kg) 2250 Spurenelemente Jod (as Calcium Iodate Anhydrous) (mg/kg) 1,5 Mangan (as manganous oxide) (mg/kg) 47 Eisen (as ferrous sulphate, monohydrate) (mg/kg) 47 Kupfer (as Cupric sulphate, pentahydrate) (mg/kg)10 Zink (as Sulphate Monohydrate) (mg/kg) 115 Selen (as sodium selenite) (mg/kg) 0,1",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "22,30 %"
      },
      {
        "label": "Rohfett",
        "value": "13,20 %"
      },
      {
        "label": "Rohasche",
        "value": "8,20 %"
      },
      {
        "label": "Rohfaser",
        "value": "6,70 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "8,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Soja",
    "arguments": [
      "Die pflanzlichen Eiweiße in diesem Futter stammen aus Sojabohnen und Lupine",
      "Bio Futter seit 1992",
      "Aufgrund des etwas höheren Energiegehalts ist das Trockenfutter sehr gut geeignet für aktivere, vegetarisch ernährte Hunde."
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4700447.png"
    ],
    "related": [
      "bio-huhn-2kg-hund-trockenfutter-yarrah",
      "bio-huhn-5kg-hund-trockenfutter-yarrah",
      "bio-huhn-10kg-hund-trockenfutter-yarrah",
      "bio-huhn-15kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-2kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-10kg-hund-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "kleine-rassen-auch-welpen-2kg-bio-hund-trockenfutter-yarrah",
    "artNr": "4700454",
    "name": "Kleine Rassen (auch Welpen) 2kg Bio Hund Trockenfutter Yarrah",
    "subtitle": "Knuspriges Trockenfutter mit Bio-Hühnchen, MSC-Fisch und Erbsen.",
    "category": "hunde",
    "subcategory": "Trockenfutter",
    "price": 20.25,
    "uvp": 20.25,
    "weight": "2 kg",
    "rating": 4.4,
    "reviewCount": 234,
    "shortDescription": "kleine Körnung für kleine Hunde bis ca. 15 kg",
    "description": "Yarrah Biologisches Hundefutter für kleine Rassen wurde speziell für kleinere Tiere (unter 15 kg) entwickelt. Die Mischung aus Huhn und Getreide ist äußerst gut verdaulich. Die Wahrscheinlichkeit von allergischen Reaktionen oder Magen- und Darmbeschwerden ist gering.",
    "ingredients": "Huhn getrocknet* (19%), Hafer*, Weizen*, Mais*, Hühnerfett*, Sojaflocken*, Reisprotein*, Erbsen*, MSC Hering getrocknet¹, hydrolysierte leber*, Sojabohnen*, Bierhefe, Sonnenblumenkernschalen*, Mineralstoffe, MSC Fischöl¹. * = aus kontrolliert biologischem Anbau. ¹Aus einer MSC-zertifizierten nachhaltigen Fischerei. www.msc.org/de | www.msc.org/ch. 96% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": "Vitamin A (as Retinyl acetate) (IE/kg) 18000 Vitamin D3 (Cholecalciferol) (IE/kg) 1800 Vitamin E (DL- ?  tocopheryl-acetate) (mg/kg) 195 Spurenelemente: Jod (as Calcium Iodate Anhydrous) (mg/kg) 1,5 Mangan (as manganous oxide) (mg/kg) 34 Eisen (as ferrous sulphate, monohydrate) (mg/kg)51 Kupfer (as Cupric sulphate, pentahydrate) (mg/kg)10 Zink (as Sulphate Monohydrate) (mg/kg) 108 Selen (as sodium selenite) (mg/kg) 0,10",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "28,00 %"
      },
      {
        "label": "Rohfett",
        "value": "18,00 %"
      },
      {
        "label": "Rohasche",
        "value": "6,50 %"
      },
      {
        "label": "Rohfaser",
        "value": "2,40 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "8,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Huhn",
    "arguments": [
      "nährstoffreich und schmackhaft",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4700454.png"
    ],
    "related": [
      "bio-huhn-2kg-hund-trockenfutter-yarrah",
      "bio-huhn-5kg-hund-trockenfutter-yarrah",
      "bio-huhn-10kg-hund-trockenfutter-yarrah",
      "bio-huhn-15kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-2kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-10kg-hund-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "kleine-rassen-auch-welpen-5kg-bio-hund-trockenfutter-yarrah",
    "artNr": "4700478",
    "name": "Kleine Rassen (auch Welpen) 5kg Bio Hund Trockenfutter Yarrah",
    "subtitle": "Knuspriges Trockenfutter mit Bio-Hühnchen, MSC-Fisch und Erbsen.",
    "category": "hunde",
    "subcategory": "Trockenfutter",
    "price": 47.99,
    "uvp": 47.99,
    "weight": "5 kg",
    "rating": 4.4,
    "reviewCount": 258,
    "shortDescription": "kleine Körnung für kleine Hunde bis ca. 15 kg",
    "description": "Yarrah Biologisches Hundefutter für kleine Rassen wurde speziell für kleinere Tiere (unter 15 kg) entwickelt. Die Mischung aus Huhn und Getreide ist äußerst gut verdaulich. Die Wahrscheinlichkeit von allergischen Reaktionen oder Magen- und Darmbeschwerden ist gering.",
    "ingredients": "Huhn getrocknet* (19%), Hafer*, Weizen*, Mais*, Hühnerfett*, Sojaflocken*, Reisprotein*, Erbsen*, MSC Hering getrocknet¹, hydrolysierte leber*, Sojabohnen*, Bierhefe, Sonnenblumenkernschalen*, Mineralstoffe, MSC Fischöl¹. * = aus kontrolliert biologischem Anbau. ¹Aus einer MSC-zertifizierten nachhaltigen Fischerei. www.msc.org/de | www.msc.org/ch. 96% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": null,
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "26,20 %"
      },
      {
        "label": "Rohfett",
        "value": "16,70 %"
      },
      {
        "label": "Rohasche",
        "value": "6,70 %"
      },
      {
        "label": "Rohfaser",
        "value": "2,30 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Huhn",
    "arguments": [
      "nährstoffreich und schmackhaft",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4700478.png"
    ],
    "related": [
      "bio-huhn-2kg-hund-trockenfutter-yarrah",
      "bio-huhn-5kg-hund-trockenfutter-yarrah",
      "bio-huhn-10kg-hund-trockenfutter-yarrah",
      "bio-huhn-15kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-2kg-hund-trockenfutter-yarrah",
      "bio-huhn-und-fisch-getreidefrei-10kg-hund-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "bio-mini-snack-50g-katze-snack-yarrah",
    "artNr": "4707151",
    "name": "Bio Mini Snack 50g Katze Snack Yarrah",
    "subtitle": "Getreidefreier Katzensnack",
    "category": "snacks",
    "subcategory": "Snack",
    "price": 3.99,
    "uvp": 3.99,
    "weight": "50 g",
    "rating": 4.5,
    "reviewCount": 181,
    "shortDescription": "Wohlriechender und gesunder Snack für alle erwachsenen Katzen. Die Form der Snacks ist dem Gebiss der Katze angepasst und animiert zum Kauen.",
    "description": "Leckerer getreidefreier Katzensnack für zwischendurch mit einem Fleischanteil von 97%, geeignet für Katzen aller Rassen und Altersgruppen. Eignet sich sehr gut zum Belohnen oder Verwöhnen ihrer Katze! Sehr schmackhafter Katzensnack mit Bio-Fleisch, in einer praktischen wiederverschließbaren Verpackung, für ihre Katze. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO.",
    "ingredients": "Rindfleisch* (37%), Schweineleber* (37%), Hühnermehl* (23%), Leinsamen* (2,8%), Salt (0,2%). * = biologisch.",
    "additives": null,
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "60,10 %"
      },
      {
        "label": "Rohfett",
        "value": "21,10 %"
      },
      {
        "label": "Rohasche",
        "value": "9,40 %"
      },
      {
        "label": "Rohfaser",
        "value": "0,90 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "4,60 %"
      }
    ],
    "feedingGuide": "Snacks sind kein Hauptfutter und sollten daher immer nur in kleineren Mengen benutzt werden.",
    "storage": "Kühl und trocken lagern",
    "flavor": null,
    "arguments": [
      "97% Fleischanteil",
      "zum Belohnen und Verwöhnen",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#7c3a2e",
    "images": [
      "/images/products/4707151.png"
    ],
    "related": [
      "bio-snack-mini-bites-100g-hund-snack-yarrah",
      "bio-kausticks-33g-3x11g-hund-snack-yarrah",
      "bio-kausticks-15g-3x5g-katze-snack-yarrah",
      "bio-kekse-vega-fur-kleinere-hunde-mehrfarbig-250g-hund-keks-yarrah",
      "bio-kekse-vega-fur-grossere-hunde-500g-hund-keks-yarrah"
    ]
  },
  {
    "slug": "bio-snack-mini-bites-100g-hund-snack-yarrah",
    "artNr": "4707153",
    "name": "Bio Snack -Mini Bites- 100g Hund Snack Yarrah",
    "subtitle": "Getreidefreier Hundesnack",
    "category": "snacks",
    "subcategory": "Snack",
    "price": 6.69,
    "uvp": 6.69,
    "weight": "100 g",
    "rating": 4.7,
    "reviewCount": 183,
    "shortDescription": "Bio Mini Snack für Hunde",
    "description": "Getreidefreier Hundesnack mit einem Gesamtfleischanteil von 97%, geeignet für Hunde aller Rassen und Altersgruppen, sowohl für Welpen als auch für ältere Hunde. Eignet sich hervorragend zum Trainieren und zum Verwöhnen ihres Hundes. Sehr schmackhafte kleine Bröckchen aus Bio-Fleisch in einer praktischen wiederverschließbaren Verpackung. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO.",
    "ingredients": "Rind* (37%), Schweineleber* (37%), mit Hühnermehl* (23%), Leinsamen (2, 8%)*, salz (0,2%). * = biologisch.",
    "additives": null,
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "60,10 %"
      },
      {
        "label": "Rohfett",
        "value": "21,10 %"
      },
      {
        "label": "Rohasche",
        "value": "9,40 %"
      },
      {
        "label": "Rohfaser",
        "value": "0,90 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "4,60 %"
      }
    ],
    "feedingGuide": "Snacks sind kein Hauptfutter und sollten daher immer nur in kleineren Mengen benutzt werden.",
    "storage": "Kühl und trocken lagern",
    "flavor": null,
    "arguments": [
      "97% Fleischanteil",
      "zum Belohnen und Verwöhnen",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#7c3a2e",
    "images": [
      "/images/products/4707153.png"
    ],
    "related": [
      "bio-mini-snack-50g-katze-snack-yarrah",
      "bio-kausticks-33g-3x11g-hund-snack-yarrah",
      "bio-kausticks-15g-3x5g-katze-snack-yarrah",
      "bio-kekse-vega-fur-kleinere-hunde-mehrfarbig-250g-hund-keks-yarrah",
      "bio-kekse-vega-fur-grossere-hunde-500g-hund-keks-yarrah"
    ]
  },
  {
    "slug": "bio-vega-getreidefrei-vegetarisch-380g-hund-nassfutter-yarrah",
    "artNr": "4707166",
    "name": "Bio VEGA (getreidefrei vegetarisch) 380g Hund Nassfutter Yarrah",
    "subtitle": "Vollwertige vegetarische Mahlzeit",
    "category": "hunde",
    "subcategory": "Nassfutter",
    "price": 4.29,
    "uvp": 4.29,
    "weight": "380 g",
    "rating": 4.800000000000001,
    "reviewCount": 196,
    "shortDescription": "Diese 380g-Dose enthält weder Fleisch noch tierische Nebenprodukte. Biologische Sojabohnen sind die Hauptzutat und ein guter Eiweißlieferant.",
    "description": "Vegetarische Bröckchen aus Sojabohnen mit biologischen Cranberries. Sehr zu empfehlen für Hunde, die tierische Eiweiße nur schwer verdauen können oder für Herrchen/Frauchen, die ihrem Hund weniger oder gar kein Fleisch geben möchten. Für Hunde ab 1 Jahr geeignet. Eine vollwertige, nährstoffreiche und sehr schmackhafte fleischlose Mahlzeit für deinen Hund. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO. Bei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen pflanzlichen Eiweiße verwendet, um sicherzustellen, dass ihr Hund genau das bekommt, was er braucht.",
    "ingredients": "Soja*, Sonnenblumenöl*, Cranberries* (2,4%), Mineralstoffe, Apfelkonzentrat*, Liebstöckel*. * = aus kontrolliert biologischem Anbau, Skal 1301.",
    "additives": "Zusatzstoffe: Vitamin A (IE/kg) : 6, Vitamin D2 (IE/kg) : 5, Vitamin E (mg/kg) : 2, Taurin (mg/kg) : 2, L-Carnitin (mg/kg) : 1, Biotin (mcg/kg) : 7, Vitamin B12 (mcg/kg) : 15",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "9,00 %"
      },
      {
        "label": "Rohfett",
        "value": "4,80 %"
      },
      {
        "label": "Rohasche",
        "value": "2,10 %"
      },
      {
        "label": "Rohfaser",
        "value": "0,50 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "76,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Soja",
    "arguments": [
      "Die zugesetzten biologischen Cranberries können helfen, das Risiko des Auftretens einer Harnwegsinfektion oder Blasenentzündung (Blaseninfektion) zu verringern",
      "Die Soja-Bröckchen werden mit Apfelkonzentrat gesüßt und schmecken dadurch noch besser",
      "Dank des hohen Wasseranteils sorgt diese Mahlzeit für einen gesunden Wasserhaushalt."
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4707166.png"
    ],
    "related": [
      "bio-brockchen-mit-huhn-und-rind-405g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-820g-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-verschiedene-sorten-pate-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-bio-truthahn-aloe-vera-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-rind-spirulina-hund-nassfutter-yarrah",
      "multi-pack-fur-hunde-verschiedene-sorten-bio-pate-6x150g-in-weihnachtlicher-verp"
    ]
  },
  {
    "slug": "bio-kekse-vega-fur-kleinere-hunde-mehrfarbig-250g-hund-keks-yarrah",
    "artNr": "4707174",
    "name": "Bio Kekse Vega für kleinere Hunde mehrfarbig 250g Hund Keks Yarrah",
    "subtitle": "Vegetarische Kekse mit Spinat, Algen und Spirulina",
    "category": "snacks",
    "subcategory": "Keks",
    "price": 3.99,
    "uvp": 3.99,
    "weight": "250 g",
    "rating": 4.4,
    "reviewCount": 204,
    "shortDescription": "Dieser Hundesnack enthält weder Fleisch noch tierische Nebenprodukte. Biologischer Spinat ist reich an Vitamin A und C und enthält Lutein und Flavonoide, die förderlich sind für die Augen und die Haut des Hundes.",
    "description": "Vegetarische Hundekekse in drei Geschmacksrichtungen, mit biologischem Spinat, Algen und Spirulina. Aufgrund der Größe des Snacks eignet er sich optimal für kleinere Hunde. Auch geeignet für Hunde, die tierische Eiweiße nur schwer verdauen können oder für Herrchen/Frauchen, die ihrem Hund einen fleischlosen Snack geben möchten. Dieser fleischlose Snack enthält weder künstliche Zusatzstoffe noch Pestizide oder GVO.",
    "ingredients": "Bio-Weizen, Bio-Mais,Bio-Glukosesirup aus Mais, Zellulose, Bio-Sonnenblumenöl,Kalzium, Bio-Spinatpulver,Salz, Bio-Malzpulver,Bierhefen, getrocknete Bio-Meeresalgen, getrocknete Bio-Spirulina.",
    "additives": null,
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "10,00 %"
      },
      {
        "label": "Rohfett",
        "value": "5,10 %"
      },
      {
        "label": "Rohasche",
        "value": "3,20 %"
      },
      {
        "label": "Rohfaser",
        "value": "4,00 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "8,00 %"
      }
    ],
    "feedingGuide": "Kekse und Snacks sind kein Hauptfutter und sollten daher immer nur in kleineren Mengen benutzt werden.",
    "storage": "Kühl und trocken lagern",
    "flavor": null,
    "arguments": [
      "Die zugesetzten biologischen Algen enthalten Vitamin A, D und E sowie Mineralstoffe und sind ein guter Eiweißlieferant. Algen tragen zu einem gleichmäßigen Stuhlgang sowie zu einem schönen Fell und dehnfähigen Muskeln bei.",
      "Biologisches Spirulina enthält Vitamin B12, Calcium, Eisen, Zink, Magnesium, Kalium und Aminosäuren  für eine rundum gesunde Ernährung. Es wirkt sich auch positiv auf den Blutzuckerspiegel aus und stärkt die Knochen.",
      "Vegetarischer Snack"
    ],
    "badges": [
      "bio",
      "vegan"
    ],
    "swatch": "#7c3a2e",
    "images": [
      "/images/products/4707174.png"
    ],
    "related": [
      "bio-kekse-vega-fur-grossere-hunde-500g-hund-keks-yarrah",
      "bio-mini-snack-50g-katze-snack-yarrah",
      "bio-snack-mini-bites-100g-hund-snack-yarrah",
      "bio-kausticks-33g-3x11g-hund-snack-yarrah",
      "bio-kausticks-15g-3x5g-katze-snack-yarrah"
    ]
  },
  {
    "slug": "bio-brockchen-mit-huhn-und-rind-405g-hund-nassfutter-yarrah",
    "artNr": "4707177",
    "name": "Bio Bröckchen mit Huhn und Rind 405g Hund Nassfutter Yarrah",
    "subtitle": "Saftige Bröckchen in eigener Soße",
    "category": "hunde",
    "subcategory": "Nassfutter",
    "price": 3.35,
    "uvp": 3.35,
    "weight": "405 g",
    "rating": 4.7,
    "reviewCount": 207,
    "shortDescription": "Die Bröckchen können Hunde mühelos aufnehmen und dadurch, dass das Aroma des Fleisches von der Soße aufgenommen wird, erhält das Nassfutter noch mehr Geschmack.",
    "description": "Bröckchen mit biologischem Huhn und Rind, die mit Nessel und Tomate angereichert sind, um der Mahlzeit ihres Hundes mehr Struktur zu verleihen. Geeignet für Hunde aller Rassen und Altersgruppen, sowohl für Welpen als auch für ältere Hunde. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit mit biologischem Fleisch für ihren Hund. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide oder GVO und mit den am leichtesten verdaulichen Eiweißen, um sicherzustellen, dass ihr Hund genau das bekommt, was er braucht.",
    "ingredients": "35% Fleisch* und tierische Nebenerzeugnisse* (Rind* 5%), Getreide* (Weizen* 6%), Mineralstoffe, Pflanzliche Nebenerzeugnisse* (Brennnessel* 0,2%, Tomate* 0,2%). * = aus kontrolliert biologischem Anbau, Skal 1301.",
    "additives": "Zusatzstoffe: Vitamin A (IE/kg) : 11, Vitamin D3 (IE/kg) : 15, Vitamin E (mg/kg) : 1, Biotin (mcg/kg) : 2",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "8,00 %"
      },
      {
        "label": "Rohfett",
        "value": "5,00 %"
      },
      {
        "label": "Rohasche",
        "value": "2,00 %"
      },
      {
        "label": "Rohfaser",
        "value": "0,40 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "81,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Rind",
    "arguments": [
      "nährstoffreich und schmackhaft",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4707177.png"
    ],
    "related": [
      "bio-vega-getreidefrei-vegetarisch-380g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-820g-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-verschiedene-sorten-pate-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-bio-truthahn-aloe-vera-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-rind-spirulina-hund-nassfutter-yarrah",
      "multi-pack-fur-hunde-verschiedene-sorten-bio-pate-6x150g-in-weihnachtlicher-verp"
    ]
  },
  {
    "slug": "bio-brockchen-mit-huhn-und-rind-820g-hund-nassfutter-yarrah",
    "artNr": "4707192",
    "name": "Bio Bröckchen mit Huhn und Rind 820g Hund Nassfutter Yarrah",
    "subtitle": "Saftige Bröckchen in eigener Soße",
    "category": "hunde",
    "subcategory": "Nassfutter",
    "price": 5.59,
    "uvp": 5.59,
    "weight": "820 g",
    "rating": 4.4,
    "reviewCount": 222,
    "shortDescription": "Die Bröckchen können Hunde mühelos aufnehmen und dadurch, dass das Aroma des Fleisches von der Soße aufgenommen wird, erhält das Nassfutter noch mehr Geschmack.",
    "description": "Bröckchen mit biologischem Huhn und Rind, die mit Nessel und Tomate angereichert sind, um der Mahlzeit ihres Hundes mehr Struktur zu verleihen. Geeignet für Hunde aller Rassen und Altersgruppen, sowohl für Welpen als auch für ältere Hunde. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit mit biologischem Fleisch für ihren Hund. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide oder GVO und mit den am leichtesten verdaulichen Eiweißen, um sicherzustellen, dass ihr Hund genau das bekommt, was er braucht.",
    "ingredients": "35% Fleisch* und tierische Nebenerzeugnisse* (Rind* 5%), Getreide* (Weizen* 6%), Mineralstoffe, Pflanzliche Nebenerzeugnisse* (Brennnessel* 0,2%, Tomate* 0,2%). * = aus kontrolliert biologischem Anbau, Skal 1301.",
    "additives": "Zusatzstoffe: Vitamin A (IE/kg) : 11, Vitamin D3 (IE/kg) : 15, Vitamin E (mg/kg) : 1, Biotin (mcg/kg) : 2",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "8,00 %"
      },
      {
        "label": "Rohfett",
        "value": "5,00 %"
      },
      {
        "label": "Rohasche",
        "value": "2,00 %"
      },
      {
        "label": "Rohfaser",
        "value": "0,40 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "81,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Rind",
    "arguments": [
      "nährstoffreich und schmackhaft",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4707192.png"
    ],
    "related": [
      "bio-vega-getreidefrei-vegetarisch-380g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-405g-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-verschiedene-sorten-pate-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-bio-truthahn-aloe-vera-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-rind-spirulina-hund-nassfutter-yarrah",
      "multi-pack-fur-hunde-verschiedene-sorten-bio-pate-6x150g-in-weihnachtlicher-verp"
    ]
  },
  {
    "slug": "bio-filet-mit-rind-in-sauce-85g-katze-nassfutter-yarrah",
    "artNr": "4708122",
    "name": "Bio Filet mit Rind in Sauce 85g Katze Nassfutter Yarrah",
    "subtitle": "Schmackhaftes Nassfutter mit Bio Fleisch",
    "category": "katzen",
    "subcategory": "Nassfutter",
    "price": 1.45,
    "uvp": 1.45,
    "weight": "85 g",
    "rating": 4.4,
    "reviewCount": 152,
    "shortDescription": "Pouch Beutel Bio Filets mit Rind in Soße",
    "description": "Biologische Filets in Soße mit Rind für Katzen in einem praktischen Beutel. Geeignet für Katzen aller Rassen und Altersgruppen. Vollwertiges, nährstoffreiches und sehr schmackhaftes Nassfutter mit Bio-Fleisch für ihre Katze.",
    "ingredients": "Hühnerfleisch*, Hühnerkarkasse*, Rinderleber* (4%), Weizengluten*, Hühnerleber*, Mineralien, Erbsenstärke*, Sonnenblumenöl*. *= aus kontrolliert biologischem Anbau. 100% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft",
    "additives": "Vitamin D3 (Cholecalciferol, Cholécalciférol) 160IU/UI Vitamine E (DL-?-Tocopheryl acetate, Acétate de toutrac-?-tocophéryle) 30mg. Taurin(e) 520mg. Zink (Zinc sulphate monohydrate, Sulfate de zinc monohydraté) 10mg Mangan, (Manganese (II) oxide, 2mg Kupfer (Copper (II) sulphate pentahydrate 1,2mg Jod (Calcium iodate anhydrous) 0,2mg.",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "8,50 %"
      },
      {
        "label": "Rohfett",
        "value": "4,50 %"
      },
      {
        "label": "Rohasche",
        "value": "2,00 %"
      },
      {
        "label": "Rohfaser",
        "value": "0,40 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "82,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Rind",
    "arguments": [
      "Filets in Soße",
      "im praktischen Pouch Beutel",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4708122.png"
    ],
    "related": [
      "bio-filet-mit-huhn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-truthahn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-verschiedene-sorten-pate-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-lachs-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-huhn-truthahn-katze-nassfutter-yarrah",
      "multi-pack-fur-katzen-verschiedene-sorten-bio-pate-8x100g-in-weihnachtlicher-ver"
    ]
  },
  {
    "slug": "bio-filet-mit-huhn-in-sauce-85g-katze-nassfutter-yarrah",
    "artNr": "4708136",
    "name": "Bio Filet mit Huhn in Sauce 85g Katze Nassfutter Yarrah",
    "subtitle": "Schmackhaftes Nassfutter mit Bio Fleisch",
    "category": "katzen",
    "subcategory": "Nassfutter",
    "price": 1.45,
    "uvp": 1.45,
    "weight": "85 g",
    "rating": 4.6000000000000005,
    "reviewCount": 166,
    "shortDescription": "Pouch Beutel Bio Filets mit Huhn in Soße",
    "description": "Biologische Filets in Soße mit Huhn für Katzen in einem praktischen Beutel. Geeignet für Katzen aller Rassen und Altersgruppen. Vollwertiges, nährstoffreiches und sehr schmackhaftes Nassfutter mit Bio-Fleisch für ihre Katze.",
    "ingredients": "Hühnerfleisch*, Hühnerleber* (6,5%), Hühnerkarkasse*, Weizengluten*, Mineralien, Erbsenstärke*, Sonnenblumenöl*. *= aus kontrolliert biologischem Anbau. 100% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": "Vitamin D3 (Cholecalciferol, Cholécalciférol) 160IU/UI Vitamine E (DL-?-Tocopheryl acetate, Acétate de toutrac-?-tocophéryle) 30mg. Taurin(e) 520mg. Zink (Zinc sulphate monohydrate, Sulfate de zinc monohydraté) 10mg Mangan, (Manganese (II) oxide, 2mg Kupfer (Copper (II) sulphate pentahydrate 1,2mg Jod (Calcium iodate anhydrous) 0,2mg.",
    "nutrition": [],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Huhn",
    "arguments": [
      "Filets in Soße",
      "im praktischen Pouch Beutel",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4708136.png"
    ],
    "related": [
      "bio-filet-mit-rind-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-truthahn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-verschiedene-sorten-pate-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-lachs-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-huhn-truthahn-katze-nassfutter-yarrah",
      "multi-pack-fur-katzen-verschiedene-sorten-bio-pate-8x100g-in-weihnachtlicher-ver"
    ]
  },
  {
    "slug": "bio-filet-mit-truthahn-in-sauce-85g-katze-nassfutter-yarrah",
    "artNr": "4708142",
    "name": "Bio Filet mit Truthahn in Sauce 85g Katze Nassfutter Yarrah",
    "subtitle": "Schmackhaftes Nassfutter mit Bio Fleisch",
    "category": "katzen",
    "subcategory": "Nassfutter",
    "price": 1.45,
    "uvp": 1.45,
    "weight": "85 g",
    "rating": 4.6000000000000005,
    "reviewCount": 172,
    "shortDescription": "Pouch Beutel Bio Filets mit Truthahn in Soße",
    "description": "Biologische Filets in Soße mit Truthahn für Katzen in einem praktischen Beutel. Geeignet für Katzen aller Rassen und Altersgruppen. Vollwertiges, nährstoffreiches und sehr schmackhaftes Nassfutter mit Bio-Fleisch für ihre Katze.",
    "ingredients": "Hühnerfleisch*, Hühnerleber* (6,5%), Hühnerkarkasse*, Putenfleisch* (5%), Weizengluten*, Mineralien, Erbsenstärke*, Sonnenblumenöl*. *= aus kontrolliert biologischem Anbau. 100% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": "Vitamin D3 (Cholecalciferol, Cholécalciférol) 160IU/UI Vitamine E (DL-?-Tocopheryl acetate, Acétate de toutrac-?-tocophéryle) 30mg. Taurin(e) 520mg. Zink (Zinc sulphate monohydrate, Sulfate de zinc monohydraté) 10mg Mangan, (Manganese (II) oxide, 2mg Kupfer (Copper (II) sulphate pentahydrate 1,2mg Jod (Calcium iodate anhydrous) 0,2mg",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "8,50 %"
      },
      {
        "label": "Rohfett",
        "value": "4,50 %"
      },
      {
        "label": "Rohasche",
        "value": "2,00 %"
      },
      {
        "label": "Rohfaser",
        "value": "0,40 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "82,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Truthahn",
    "arguments": [
      "Filets in Soße",
      "im praktischen Pouch Beutel",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4708142.png"
    ],
    "related": [
      "bio-filet-mit-rind-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-huhn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-verschiedene-sorten-pate-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-lachs-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-huhn-truthahn-katze-nassfutter-yarrah",
      "multi-pack-fur-katzen-verschiedene-sorten-bio-pate-8x100g-in-weihnachtlicher-ver"
    ]
  },
  {
    "slug": "bio-multi-pack-fur-hunde-verschiedene-sorten-pate-hund-nassfutter-yarrah",
    "artNr": "4709200",
    "name": "Bio Multi-Pack für Hunde verschiedene Sorten Pate Hund Nassfutter Yarrah",
    "subtitle": "3 Sorten getreidefreies Patè",
    "category": "hunde",
    "subcategory": "Nassfutter",
    "price": 9.99,
    "uvp": 9.99,
    "weight": "900 g",
    "rating": 4.800000000000001,
    "reviewCount": 230,
    "shortDescription": "Geeignet für Hunde aller Rassen und Altersgruppen, sowohl für Welpen als auch für ältere Hunde",
    "description": "Das Multipack umfasst drei unterschiedliche Nassfutter-Geschmacksrichtungen in Aluschalen: Zwei Aluschalen enthalten Pastete mit Huhn und Truthahn, zwei Schalen mit Pastete mit Huhn und zwei Schalen mit Pastete mit Huhn und Rind.",
    "ingredients": "Siehe in der Produktliste in diesem Set",
    "additives": "Siehe in der Produktliste in diesem Set",
    "nutrition": [],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Verschiedene",
    "arguments": [
      "nährstoffreich und schmackhaft",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4709200.png"
    ],
    "related": [
      "bio-vega-getreidefrei-vegetarisch-380g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-405g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-820g-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-bio-truthahn-aloe-vera-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-rind-spirulina-hund-nassfutter-yarrah",
      "multi-pack-fur-hunde-verschiedene-sorten-bio-pate-6x150g-in-weihnachtlicher-verp"
    ]
  },
  {
    "slug": "bio-multi-pack-fur-katzen-verschiedene-sorten-pate-katze-nassfutter-yarrah",
    "artNr": "4709201",
    "name": "Bio Multi-Pack für Katzen verschiedene Sorten Pate Katze Nassfutter Yarrah",
    "subtitle": "Multipack mit getreidefreier Pastet in 3 Geschmacksrichtungen",
    "category": "katzen",
    "subcategory": "Nassfutter",
    "price": 10.69,
    "uvp": 10.69,
    "weight": "800 g",
    "rating": 4.9,
    "reviewCount": 231,
    "shortDescription": "Ein abwechslungsreiches Menü für Ihre Katze mit getreidefreier Pastete in drei Geschmacksrichtungen",
    "description": "Das Multipack umfasst drei unterschiedliche Nassfutter-Geschmacksrichtungen in Aluschalen: Zwei Aluschalen enthalten Pastete mit Lachs, drei Schalen mit Pastete mit Huhn und Truthahn und drei Schalen mit Pastete mit Huhn und Rind.",
    "ingredients": "Siehe in der Produktliste in diesem Set",
    "additives": "Siehe in der Produktliste in diesem Set",
    "nutrition": [],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Verschiedene",
    "arguments": [
      "Der Inhalt der 100g-Aluschale ist eine ideale Einzelportion für Katzen.",
      "Hoher Wasseranteil für gesunden Wasserhaushalt",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4709201.png"
    ],
    "related": [
      "bio-filet-mit-rind-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-huhn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-truthahn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-lachs-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-huhn-truthahn-katze-nassfutter-yarrah",
      "multi-pack-fur-katzen-verschiedene-sorten-bio-pate-8x100g-in-weihnachtlicher-ver"
    ]
  },
  {
    "slug": "bio-multi-pack-fur-hunde-pate-bio-truthahn-aloe-vera-hund-nassfutter-yarrah",
    "artNr": "4709202",
    "name": "Bio Multi-Pack für Hunde Pate Bio Truthahn Aloe Vera Hund Nassfutter Yarrah",
    "subtitle": "6 x getreidefreie Pastete",
    "category": "hunde",
    "subcategory": "Nassfutter",
    "price": 9.99,
    "uvp": 9.99,
    "weight": "900 g",
    "rating": 4.4,
    "reviewCount": 232,
    "shortDescription": "Geeignet für Hunde aller Rassen und Altersgruppen, sowohl für Welpen als auch für ältere Hunde",
    "description": "Das Multipack umfasst 6 Aluschalen mit getreidefreier Pastete mit Huhn und Truthahn.",
    "ingredients": "Siehe in der Produktliste in diesem Set",
    "additives": "Siehe in der Produktliste in diesem Set",
    "nutrition": [],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Truthahn",
    "arguments": [
      "nährstoffreich und schmackhaft",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4709202.png"
    ],
    "related": [
      "bio-vega-getreidefrei-vegetarisch-380g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-405g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-820g-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-verschiedene-sorten-pate-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-rind-spirulina-hund-nassfutter-yarrah",
      "multi-pack-fur-hunde-verschiedene-sorten-bio-pate-6x150g-in-weihnachtlicher-verp"
    ]
  },
  {
    "slug": "bio-multi-pack-fur-katzen-pate-bio-lachs-katze-nassfutter-yarrah",
    "artNr": "4709203",
    "name": "Bio Multi-Pack für Katzen Pate Bio Lachs Katze Nassfutter Yarrah",
    "subtitle": "Multipack mit 8x getreidefreie Pastete mit Lachs",
    "category": "katzen",
    "subcategory": "Nassfutter",
    "price": 10.69,
    "uvp": 10.69,
    "weight": "800 g",
    "rating": 4.5,
    "reviewCount": 233,
    "shortDescription": "Diese Aluschale enthält MSC-Lachs. MSC-Lachs ist reich an Omega-3- und Omega-6-Fettsäuren, hat einen entzündungshemmenden Effekt auf die Haut und auf das Fell und trägt zur Beweglichkeit der Gelenke bei.",
    "description": "Getreidefreie Pastete mit Lachs und Algen, geeignet für Katzen aller Rassen und Altersgruppen. Ein Festmahl für Katzen! Vollwertiges, nährstoffreiches und sehr schmackhaftes Nassfutter mit Bio-Fleisch für Ihre Katze. Rein natürliches Futter ohne künstliche Zusatzstoffe, Pestizide und GVO. \nBei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen Eiweiße verwendet, um sicherzustellen, dass Ihre Katze genau das bekommt, was sie braucht.",
    "ingredients": "Siehe in der Produktliste in diesem Set",
    "additives": null,
    "nutrition": [],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Lachs",
    "arguments": [
      "Der Inhalt der 100g-Aluschale ist eine ideale Einzelportion für Katzen.",
      "Hoher Wasseranteil für gesunden Wasserhaushalt",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4709203.png"
    ],
    "related": [
      "bio-filet-mit-rind-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-huhn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-truthahn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-verschiedene-sorten-pate-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-huhn-truthahn-katze-nassfutter-yarrah",
      "multi-pack-fur-katzen-verschiedene-sorten-bio-pate-8x100g-in-weihnachtlicher-ver"
    ]
  },
  {
    "slug": "bio-multi-pack-fur-hunde-pate-rind-spirulina-hund-nassfutter-yarrah",
    "artNr": "4709204",
    "name": "Bio Multi-Pack für Hunde Pate Rind Spirulina Hund Nassfutter Yarrah",
    "subtitle": "6 x getreidefreie Pastete",
    "category": "hunde",
    "subcategory": "Nassfutter",
    "price": 9.99,
    "uvp": 9.99,
    "weight": "900 g",
    "rating": 4.6000000000000005,
    "reviewCount": 234,
    "shortDescription": "Geeignet für Hunde aller Rassen und Altersgruppen, sowohl für Welpen als auch für ältere Hunde",
    "description": "Das Multipack umfasst 6 Aluschalen mit getreidefreier Pastete mit Rind und Huhn.",
    "ingredients": "Siehe in der Produktliste in diesem Set",
    "additives": "Siehe in der Produktliste in diesem Set",
    "nutrition": [],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Rind",
    "arguments": [
      "nährstoffreich und schmackhaft",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4709204.png"
    ],
    "related": [
      "bio-vega-getreidefrei-vegetarisch-380g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-405g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-820g-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-verschiedene-sorten-pate-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-bio-truthahn-aloe-vera-hund-nassfutter-yarrah",
      "multi-pack-fur-hunde-verschiedene-sorten-bio-pate-6x150g-in-weihnachtlicher-verp"
    ]
  },
  {
    "slug": "bio-multi-pack-fur-katzen-pate-bio-huhn-truthahn-katze-nassfutter-yarrah",
    "artNr": "4709205",
    "name": "Bio Multi-Pack für Katzen Pate Bio Huhn&Truthahn Katze Nassfutter Yarrah",
    "subtitle": "Multipack mit 8x getreidefreie Bröckchen mit Huhn und Truthahn",
    "category": "katzen",
    "subcategory": "Nassfutter",
    "price": 10.69,
    "uvp": 10.69,
    "weight": "800 g",
    "rating": 4.7,
    "reviewCount": 235,
    "shortDescription": "Diese Aluschale enthält 32% Huhn und 10% Truthahn.",
    "description": "Getreidefreie Bröckchen mit Huhn und Truthahn mit Aloe vera, geeignet für Katzen aller Rassen und Altersgruppen. Vollwertiges, nährstoffreiches und sehr schmackhaftes Nassfutter mit Bio-Fleisch für Ihre Katze. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO. \nBei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen Eiweiße verwendet, um sicherzustellen, dass Ihre Katze genau das bekommt, was sie braucht.",
    "ingredients": "Siehe in der Produktliste in diesem Set",
    "additives": "Siehe in der Produktliste in diesem Set",
    "nutrition": [],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Truthahn",
    "arguments": [
      "Der Inhalt der 100g-Aluschale ist eine ideale Einzelportion für Katzen.",
      "Hoher Wasseranteil für gesunden Wasserhaushalt",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4709205.png"
    ],
    "related": [
      "bio-filet-mit-rind-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-huhn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-truthahn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-verschiedene-sorten-pate-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-lachs-katze-nassfutter-yarrah",
      "multi-pack-fur-katzen-verschiedene-sorten-bio-pate-8x100g-in-weihnachtlicher-ver"
    ]
  },
  {
    "slug": "multi-pack-fur-hunde-verschiedene-sorten-bio-pate-6x150g-in-weihnachtlicher-verp",
    "artNr": "4709206",
    "name": "Multi-Pack für Hunde verschiedene Sorten Bio Pate 6x150g (in weihnachtlicher Verpackung) Hund Nassfutter Yarrah",
    "subtitle": "3 Sorten getreidefreies Patè",
    "category": "hunde",
    "subcategory": "Nassfutter",
    "price": 9.99,
    "uvp": 9.99,
    "weight": "900 g",
    "rating": 4.800000000000001,
    "reviewCount": 236,
    "shortDescription": "Geeignet für Hunde aller Rassen und Altersgruppen, sowohl für Welpen als auch für ältere Hunde",
    "description": "Das Multipack umfasst drei unterschiedliche Nassfutter-Geschmacksrichtungen in Aluschalen: Zwei Aluschalen enthalten Pastete mit Huhn und Truthahn, zwei Schalen mit Pastete mit Huhn und zwei Schalen mit Pastete mit Huhn und Rind.",
    "ingredients": "Siehe in der Produktliste in diesem Set",
    "additives": "Siehe in der Produktliste in diesem Set",
    "nutrition": [],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Verschiedene",
    "arguments": [
      "nährstoffreich und schmackhaft",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4709206.png"
    ],
    "related": [
      "bio-vega-getreidefrei-vegetarisch-380g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-405g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-820g-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-verschiedene-sorten-pate-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-bio-truthahn-aloe-vera-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-rind-spirulina-hund-nassfutter-yarrah"
    ]
  },
  {
    "slug": "multi-pack-fur-katzen-verschiedene-sorten-bio-pate-8x100g-in-weihnachtlicher-ver",
    "artNr": "4709207",
    "name": "Multi-Pack für Katzen verschiedene Sorten Bio Pate 8x100g (in weihnachtlicher Verpackung) Katze Nassfutter Yarrah",
    "subtitle": "Multipack mit getreidefreier Pastet in 3 Geschmacksrichtungen",
    "category": "katzen",
    "subcategory": "Nassfutter",
    "price": 10.69,
    "uvp": 10.69,
    "weight": "800 g",
    "rating": 4.9,
    "reviewCount": 237,
    "shortDescription": "Ein abwechslungsreiches Menü für Ihre Katze mit getreidefreier Pastete in drei Geschmacksrichtungen",
    "description": "Das Multipack umfasst drei unterschiedliche Nassfutter-Geschmacksrichtungen in Aluschalen: Zwei Aluschalen enthalten Pastete mit Lachs, drei Schalen mit Pastete mit Huhn und Truthahn und drei Schalen mit Pastete mit Huhn und Rind.",
    "ingredients": "Siehe in der Produktliste in diesem Set",
    "additives": "Siehe in der Produktliste in diesem Set",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "11,00 %"
      },
      {
        "label": "Rohfett",
        "value": "10,00 %"
      },
      {
        "label": "Rohasche",
        "value": "6,00 %"
      },
      {
        "label": "Rohfaser",
        "value": "0,00 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "73,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Verschiedene",
    "arguments": [
      "Der Inhalt der 100g-Aluschale ist eine ideale Einzelportion für Katzen.",
      "Hoher Wasseranteil für gesunden Wasserhaushalt",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4709207.png"
    ],
    "related": [
      "bio-filet-mit-rind-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-huhn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-truthahn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-verschiedene-sorten-pate-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-lachs-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-huhn-truthahn-katze-nassfutter-yarrah"
    ]
  },
  {
    "slug": "bio-pate-mit-huhn-400g-hund-nassfutter-yarrah",
    "artNr": "4710209",
    "name": "Bio Pate mit Huhn 400g Hund Nassfutter Yarrah",
    "subtitle": "Getreidefreies Hühnerpatè",
    "category": "hunde",
    "subcategory": "Nassfutter",
    "price": 3.35,
    "uvp": 3.35,
    "weight": "400 g",
    "rating": 4.9,
    "reviewCount": 239,
    "shortDescription": "Die biologischen Erbsen sind glutenfrei und liefern zusätzliche Ballaststoffe. Sie helfen auch dabei, den Blutzuckerspiegel niedrig zu halten.",
    "description": "Leckere, getreidefreie, biologische Hühnerpastete, die mit Spirulina und Algen angereichert ist, um der Mahlzeit ihres Hundes mehr Struktur zu verleihen. Geeignet für Hunde aller Rassen und Altersgruppen, sowohl für Welpen als auch für ältere Hunde. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit mit biologischem Fleisch für ihren Hund. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide oder GVO und mit den am leichtesten verdaulichen Eiweißen, um sicherzustellen, dass ihr Hund genau das bekommt, was er braucht.",
    "ingredients": "52% Fleisch* und tierische Nebenerzeugnisse* (Huhn* 19%), Pflanzliche Nebenerzeugnisse* Gemüse* (Erbsen*)pflanzliche Derivate*,Mineralstoffe, Algen* (0,6% Meeresalgen getrocknet*, 0,1% Spirulina getrocknet*). * = aus kontrolliert biologischem Anbau, Skal 1301.",
    "additives": "Zusatzstoffe: , Vitamin D3 (IE/kg) : 11, Vitamin E (mg/kg) : 1, Biotin (mcg/kg) : 65",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "9,00 %"
      },
      {
        "label": "Rohfett",
        "value": "5,00 %"
      },
      {
        "label": "Rohasche",
        "value": "2,00 %"
      },
      {
        "label": "Rohfaser",
        "value": "0,60 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "81,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Huhn",
    "arguments": [
      "nährstoffreich und schmackhaft",
      "Hoher Wasseranteil für gesunden Wasserhaushalt",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4710209.png"
    ],
    "related": [
      "bio-vega-getreidefrei-vegetarisch-380g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-405g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-820g-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-verschiedene-sorten-pate-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-bio-truthahn-aloe-vera-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-rind-spirulina-hund-nassfutter-yarrah"
    ]
  },
  {
    "slug": "bio-brockchen-mit-huhn-405g-hund-nassfutter-yarrah",
    "artNr": "4710256",
    "name": "Bio Bröckchen mit Huhn 405g Hund Nassfutter Yarrah",
    "subtitle": "Saftige Bröckchen in eigener Soße",
    "category": "hunde",
    "subcategory": "Nassfutter",
    "price": 3.35,
    "uvp": 3.35,
    "weight": "405 g",
    "rating": 4.800000000000001,
    "reviewCount": 36,
    "shortDescription": "Diese Dose enthält Einzelfleisch-Protein und 35% Hühnchenfleisch.",
    "description": "Saftige, biologische Bröckchen vom Huhn, die mit Nessel und Tomate angereichert sind, um der Mahlzeit ihres Hundes mehr Struktur zu verleihen. Geeignet für Hunde aller Rassen und Altersgruppen, sowohl für Welpen als auch für ältere Hunde. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit mit biologischem Fleisch für ihren Hund. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide oder GVO und mit den am leichtesten verdaulichen Eiweißen, um sicherzustellen, dass ihr Hund genau das bekommt, was er braucht.",
    "ingredients": "35% Fleisch* und tierische Nebenerzeugnisse* (Huhn* 35%), Getreide* (Weizen* 6%), Mineralstoffe, Pflanzliche Nebenerzeugnisse* (Brennnessel* 0,2%, Tomate* 0,2%). * = aus kontrolliert biologischem Anbau, Skal 1301.",
    "additives": "Zusatzstoffe: Vitamin A (IE/kg) : 11, Vitamin D3 (IE/kg) : 15, Vitamin E (mg/kg) : 1, Biotin (mcg/kg) : 2",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "8,00 %"
      },
      {
        "label": "Rohfett",
        "value": "5,00 %"
      },
      {
        "label": "Rohasche",
        "value": "2,00 %"
      },
      {
        "label": "Rohfaser",
        "value": "0,40 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "81,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Huhn",
    "arguments": [
      "nährstoffreich und schmackhaft",
      "Hoher Wasseranteil für gesunden Wasserhaushalt",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4710256.png"
    ],
    "related": [
      "bio-vega-getreidefrei-vegetarisch-380g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-405g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-820g-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-verschiedene-sorten-pate-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-bio-truthahn-aloe-vera-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-rind-spirulina-hund-nassfutter-yarrah"
    ]
  },
  {
    "slug": "bio-brockchen-mit-huhn-820g-hund-nassfutter-yarrah",
    "artNr": "4710259",
    "name": "Bio Bröckchen mit Huhn 820g Hund Nassfutter Yarrah",
    "subtitle": "Saftige Bröckchen in eigener Soße",
    "category": "hunde",
    "subcategory": "Nassfutter",
    "price": 5.59,
    "uvp": 5.59,
    "weight": "820 g",
    "rating": 4.5,
    "reviewCount": 39,
    "shortDescription": "Diese Dose enthält Einzelfleisch-Protein und 35% Hühnchenfleisch.",
    "description": "Saftige, biologische Bröckchen vom Huhn, die mit Nessel und Tomate angereichert sind, um der Mahlzeit ihres Hundes mehr Struktur zu verleihen. Geeignet für Hunde aller Rassen und Altersgruppen, sowohl für Welpen als auch für ältere Hunde. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit mit biologischem Fleisch für ihren Hund. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide oder GVO und mit den am leichtesten verdaulichen Eiweißen, um sicherzustellen, dass ihr Hund genau das bekommt, was er braucht.",
    "ingredients": "35% Fleisch* und tierische Nebenerzeugnisse* (Huhn* 35%), Getreide* (Weizen* 6%), Mineralstoffe, Pflanzliche Nebenerzeugnisse* (Brennnessel* 0,2%, Tomate* 0,2%). * = aus kontrolliert biologischem Anbau, Skal 1301.",
    "additives": "Zusatzstoffe: Vitamin A (IE/kg) : 11, Vitamin D3 (IE/kg) : 15, Vitamin E (mg/kg) : 1, Biotin (mcg/kg) : 2",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "8,00 %"
      },
      {
        "label": "Rohfett",
        "value": "5,00 %"
      },
      {
        "label": "Rohasche",
        "value": "2,00 %"
      },
      {
        "label": "Rohfaser",
        "value": "0,40 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "81,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Huhn",
    "arguments": [
      "nährstoffreich und schmackhaft",
      "Hoher Wasseranteil für gesunden Wasserhaushalt",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4710259.png"
    ],
    "related": [
      "bio-vega-getreidefrei-vegetarisch-380g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-405g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-820g-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-verschiedene-sorten-pate-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-bio-truthahn-aloe-vera-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-rind-spirulina-hund-nassfutter-yarrah"
    ]
  },
  {
    "slug": "bio-vegetarische-brockchen-150g-hund-nassfutter-yarrah",
    "artNr": "4710260",
    "name": "Bio Vegetarische Bröckchen 150g Hund Nassfutter Yarrah",
    "subtitle": "Vegetarische Bröckchen in eigene Soße",
    "category": "hunde",
    "subcategory": "Nassfutter",
    "price": 1.79,
    "uvp": 1.79,
    "weight": "150 g",
    "rating": 4.6000000000000005,
    "reviewCount": 40,
    "shortDescription": "Diese 150g-Aluschalenmahlzeit ist vegetarisch und enthält kein Fleisch.",
    "description": "Geschmackvolle vegetarische Bröckchen aus Sojabohnen mit biologischen Erbsen, Möhren und Hagebutten. Sehr zu empfehlen für Hunde, die tierische Eiweiße nur schwer verdauen können oder für Herrchen/Frauchen, die ihrem Hund weniger oder gar kein Fleisch geben möchten. Für Hunde ab 1 Jahr geeignet. Eine vollwertige, nährstoffreiche und sehr schmackhafte fleischlose Mahlzeit für deinen Hund. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO. Bei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen pflanzlichen Eiweiße verwendet, um sicherzustellen, dass dein Hund genau das bekommt, was er braucht.",
    "ingredients": "Soja*, Gemüse* (10% von getrocknete erbsen*, 2% von getrocknete möhren*), Öle* und Fette* (Sonnenblumenöl*), Mineralstoffe, Fruchte* (0,2% Hagebutte*), Pflanzliche Nebenerzeugnisse* (Liebstöckel*). * = biologisch.",
    "additives": "Zusatzstoffe: Vitamin A (IE/kg) : 6, Vitamin D2 (IE/kg) : 5, Vitamin E (mg/kg) : 2, Taurin (mg/kg) : 2, L-Carnitin (mg/kg) : 1, Biotin (mcg/kg) : 5, Vitamin B2 (mg/kg) : 5, Vitamin B6 (mg/kg) : 3, Vitamin B12 (mcg/kg) : 15mcg",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "8,00 %"
      },
      {
        "label": "Rohfett",
        "value": "3,50 %"
      },
      {
        "label": "Rohasche",
        "value": "2,00 %"
      },
      {
        "label": "Rohfaser",
        "value": "0,60 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "78,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Soja",
    "arguments": [
      "Biologische Sojabohnen sind die Hauptzutat und ein guter Eiweißlieferant.",
      "Die biologischen Hagebutten sind reich an Vitamin C, A, B1 und B2. Sie haben eine entzündungshemmende Wirkung, reinigen das Blut und schützen vor Krebs und Herz-Kreislauf-Erkrankungen",
      "Dank des hohen Wasseranteils trägt dieses Produkt zu einem gesunden Wasserhaushalt bei."
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4710260.png"
    ],
    "related": [
      "bio-vega-getreidefrei-vegetarisch-380g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-405g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-820g-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-verschiedene-sorten-pate-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-bio-truthahn-aloe-vera-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-rind-spirulina-hund-nassfutter-yarrah"
    ]
  },
  {
    "slug": "bio-brockchen-mit-huhn-und-gemuse-150g-hund-nassfutter-yarrah",
    "artNr": "4710280",
    "name": "Bio Bröckchen mit Huhn und Gemüse 150g Hund Nassfutter Yarrah",
    "subtitle": "Saftige Bröckchen in eigener Soße",
    "category": "hunde",
    "subcategory": "Nassfutter",
    "price": 1.79,
    "uvp": 1.79,
    "weight": "150 g",
    "rating": 4.800000000000001,
    "reviewCount": 60,
    "shortDescription": "Diese 150g-Aluschalenmahlzeit enthält Einzelfleisch-Protein, mit 53% biologischem Hühnchenfleisch",
    "description": "Getreidefreie Bröckchen vom Huhn, die mit biologischen Erbsen, Möhren und Zichorie angereichert sind, verleihen der Mahlzeit ihres Hundes mehr Struktur. Eignet sich für Hunde aller Rassen und Altersgruppen, sowohl für Welpen als auch für ältere Hunde. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit mit biologischem Fleisch für ihren Hund. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide oder GVO und mit den am leichtesten verdaulichen Eiweißen, um sicherzustellen, dass ihr Hund genau das bekommt, was er braucht.",
    "ingredients": "55% Brühe* (Wasser, 14% Erbsen* und Karotten* aus getrockneten Erbsen* und Karotten*, 0,1% Liebstöckel*, 0,1% Hühnermehl*),45% Brocken (46% Hühnerfleisch*, 29% Hühnerkarkasse*, 8% Hühnerleber*, Wasser, 2% Kartoffelstärke*, 2% Sojaproteinpulver*, 2% Mineralstoffe, 1% Chicorée aus getrockneter Chicorée*). *= aus kontrolliert biologischem Anbau.",
    "additives": "Zusatzstoffe: , Vitamin D3 (IE/kg) : 275, Vitamin E (mg/kg) : 3, Biotin (mcg/kg) : 5, Vitamin B2 (mg/kg) : 5, Vitamin B6 (mg/kg) : 3, Vitamin B12 (mcg/kg) : 2",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "7,50 %"
      },
      {
        "label": "Rohfett",
        "value": "5,50 %"
      },
      {
        "label": "Rohasche",
        "value": "2,00 %"
      },
      {
        "label": "Rohfaser",
        "value": "0,40 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "82,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Huhn",
    "arguments": [
      "nährstoffreich und schmackhaft",
      "Hoher Wasseranteil für gesunden Wasserhaushalt",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4710280.png"
    ],
    "related": [
      "bio-vega-getreidefrei-vegetarisch-380g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-405g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-820g-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-verschiedene-sorten-pate-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-bio-truthahn-aloe-vera-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-rind-spirulina-hund-nassfutter-yarrah"
    ]
  },
  {
    "slug": "bio-brockchen-mit-huhn-150g-hund-nassfutter-yarrah",
    "artNr": "4710281",
    "name": "Bio Bröckchen mit Huhn 150g Hund Nassfutter Yarrah",
    "subtitle": "Saftige Bröckchen in eigener Soße",
    "category": "hunde",
    "subcategory": "Nassfutter",
    "price": 1.79,
    "uvp": 1.79,
    "weight": "150 g",
    "rating": 4.9,
    "reviewCount": 61,
    "shortDescription": "Diese 150g-Aluschalenmahlzeit enthält Einzelfleisch-Protein, mit 50% biologischem Hühnchenfleisch.",
    "description": "Saftige, biologische Bröckchen vom Huhn, die mit Nessel und Tomate angereichert sind, um der Mahlzeit ihres Hundes mehr Struktur zu verleihen. Geeignet für Hunde aller Rassen und Altersgruppen, sowohl für Welpen als auch für ältere Hunde. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit mit biologischem Fleisch für ihren Hund. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide oder GVO und mit den am leichtesten verdaulichen Eiweißen, um sicherzustellen, dass ihr Hund genau das bekommt, was er braucht.",
    "ingredients": "55% Brühe* (Wasser, 0,1% Liebstöckel*, 0,1% Hühnermehl*),45% Brocken (46% Hühnerfleisch *, 26% Hühnerkarkasse *, 11% Hühnerleber*, Wasser, 3% Aloe Vera aus getrockneter Aloe Vera*, 2% Kartoffelstärke*, 2% Sojaproteinpulver*,2% Mineralstoffe).*= aus kontrolliert biologischem Anbau",
    "additives": "Zusatzstoffe: , Vitamin D3 (IE/kg) : 275, Vitamin E (mg/kg) : 3, Biotin (mcg/kg) : 5, Vitamin B2 (mg/kg) : 5, Vitamin B6 (mg/kg) : 3, Vitamin B12 (mcg/kg) : 2",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "7,50 %"
      },
      {
        "label": "Rohfett",
        "value": "5,50 %"
      },
      {
        "label": "Rohasche",
        "value": "2,00 %"
      },
      {
        "label": "Rohfaser",
        "value": "0,40 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "83,50 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Huhn",
    "arguments": [
      "nährstoffreich und schmackhaft",
      "Hoher Wasseranteil für gesunden Wasserhaushalt",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4710281.png"
    ],
    "related": [
      "bio-vega-getreidefrei-vegetarisch-380g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-405g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-820g-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-verschiedene-sorten-pate-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-bio-truthahn-aloe-vera-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-rind-spirulina-hund-nassfutter-yarrah"
    ]
  },
  {
    "slug": "bio-brockchen-mit-huhn-und-rind-150g-hund-nassfutter-yarrah",
    "artNr": "4710282",
    "name": "Bio Bröckchen mit Huhn und Rind 150g Hund Nassfutter Yarrah",
    "subtitle": "Saftige Bröckchen in eigener Soße",
    "category": "hunde",
    "subcategory": "Nassfutter",
    "price": 1.79,
    "uvp": 1.79,
    "weight": "150 g",
    "rating": 4.4,
    "reviewCount": 62,
    "shortDescription": "Diese 150g-Aluschalenmahlzeit enthält 35% Bio-Huhn und 15% Bio-Rind",
    "description": "Bröckchen mit biologischem Huhn und Rind, die mit Nessel und Tomate angereichert sind, um der Mahlzeit ihres Hundes mehr Struktur zu verleihen. Geeignet für Hunde aller Rassen und Altersgruppen, sowohl für Welpen als auch für ältere Hunde. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit mit biologischem Fleisch für ihren Hund. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide oder GVO und mit den am leichtesten verdaulichen Eiweißen, um sicherzustellen, dass ihr Hund genau das bekommt, was er braucht.",
    "ingredients": "55% Brühe* (Wasser, 2% Thymian aus getrocknetem Thymian*, 1,2% Petersilie aus getrockneter Petersilie*, 0,1% Liebstöckel*, 0,1% Hühnermehl*), 45% Brocken (33% Hühnerfleisch*, 24% Hühnerkarkasse*, 13% Rinderleber*, 13% Rinderlunge*,Wasser, 2% Kartoffelstärke*, 2% Sojaproteinpulver*,2 % Mineralstoffe). *= aus kontrolliert biologischem Anbau.",
    "additives": "Zusatzstoffe: , Vitamin D3 (IE/kg) : 275, Vitamin E (mg/kg) : 3, Biotin (mcg/kg) : 5, Vitamin B2 (mg/kg) : 5, Vitamin B6 (mg/kg) : 3, Vitamin B12 (mcg/kg) : 2",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "7,50 %"
      },
      {
        "label": "Rohfett",
        "value": "4,50 %"
      },
      {
        "label": "Rohasche",
        "value": "2,00 %"
      },
      {
        "label": "Rohfaser",
        "value": "0,40 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "84,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Rind",
    "arguments": [
      "nährstoffreich und schmackhaft",
      "Hoher Wasseranteil für gesunden Wasserhaushalt",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4710282.png"
    ],
    "related": [
      "bio-vega-getreidefrei-vegetarisch-380g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-405g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-820g-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-verschiedene-sorten-pate-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-bio-truthahn-aloe-vera-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-rind-spirulina-hund-nassfutter-yarrah"
    ]
  },
  {
    "slug": "bio-pate-huhn-400g-katze-nassfutter-yarrah",
    "artNr": "4710509",
    "name": "Bio Pate Huhn 400g Katze Nassfutter Yarrah",
    "subtitle": "getreidefreie Hühnchenpastete",
    "category": "katzen",
    "subcategory": "Nassfutter",
    "price": 3.39,
    "uvp": 3.39,
    "weight": "400 g",
    "rating": 4.9,
    "reviewCount": 39,
    "shortDescription": "Die 400g-Dose enthält 23% Hühnchen.",
    "description": "Getreidefreie Hühnchenpastete mit Erbsen, Algen und Spirulina, geeignet für Katzen aller Rassen und Altersgruppen. Vollwertiges, nährstoffreiches und sehr schmackhaftes Nassfutter mit Bio-Fleisch für Ihre Katze. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO. \nBei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen Eiweiße verwendet, um sicherzustellen, dass Ihre Katze genau das bekommt, was sie braucht.",
    "ingredients": "52% Fleisch* und tierische Nebenerzeugnisse* (Huhn* 23%), Pflanzliche Nebenerzeugnisse*, Gemüse* (Erbsen*), pflanzliche Derivate*Mineralstoffe, Algen* (0,6% Meeresalgen getrocknet*, 0,1% Spirulina getrocknet*). * = aus kontrolliert biologischem Anbau, Skal 1301.",
    "additives": "Zusatzstoffe: , Vitamin D3 (IE/kg) : 11, Vitamin E (mg/kg) : 1, Taurin (mg/kg) : 19, Biotin (mcg/kg) : 65",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "9,00 %"
      },
      {
        "label": "Rohfett",
        "value": "5,00 %"
      },
      {
        "label": "Rohasche",
        "value": "2,00 %"
      },
      {
        "label": "Rohfaser",
        "value": "0,60 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "81,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Huhn",
    "arguments": [
      "Die biologischen Erbsen in der Yarrah-Pastete mit Huhn sind glutenfrei und liefern zusätzliche Ballaststoffe. Sie helfen auch dabei, den Blutzuckerspiegel niedrig zu halten",
      "Hoher Wasseranteil für gesunden Wasserhaushalt",
      "Bio Qualität seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4710509.png"
    ],
    "related": [
      "bio-filet-mit-rind-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-huhn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-truthahn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-verschiedene-sorten-pate-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-lachs-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-huhn-truthahn-katze-nassfutter-yarrah"
    ]
  },
  {
    "slug": "bio-pate-mit-fisch-400g-katze-nassfutter-yarrah",
    "artNr": "4710510",
    "name": "Bio Pate mit Fisch 400g Katze Nassfutter Yarrah",
    "subtitle": "getreidefreie Fischpastete",
    "category": "katzen",
    "subcategory": "Nassfutter",
    "price": 3.39,
    "uvp": 3.39,
    "weight": "400 g",
    "rating": 4.4,
    "reviewCount": 40,
    "shortDescription": "Diese 400g-Dose enthält MSC-Hering. MSC-Hering ist reich an Omega-3- und Omega-6-Fettsäuren, hat einen entzündungshemmenden Effekt auf die Haut und auf das Fell und trägt zur Beweglichkeit der Gelenke bei.",
    "description": "Getreidefreie Fischpastete mit Erbsen, Algen und Spirulina, geeignet für Katzen aller Rassen und Altersgruppen. Vollwertiges, nährstoffreiches und sehr schmackhaftes Nassfutter mit Bio-Fleisch für ihre Katze. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO. \nBei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen Eiweiße verwendet, um sicherzustellen, dass ihre Katze genau das bekommt, was sie braucht.",
    "ingredients": "47% Fleisch* und tierische Nebenerzeugnisse*, Fisch und Fischnebenerzeugnisse (Hering (MSC) 5%), Pflanzliche Nebenerzeugnisse* Gemüse* ( Erbsen*), pflanzliche Derivate*, Mineralstoffe, Algen* (0,6% Meeresalgen getrocknet*, 0,1% Spirulina getrocknet*). * = aus kontrolliert biologischem Anbau, Skal 1301.",
    "additives": "Zusatzstoffe: , Vitamin D3 (IE/kg) : 11, Vitamin E (mg/kg) : 1, Taurin (mg/kg) : 19, Biotin (mcg/kg) : 65",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "9,00 %"
      },
      {
        "label": "Rohfett",
        "value": "5,00 %"
      },
      {
        "label": "Rohasche",
        "value": "2,00 %"
      },
      {
        "label": "Rohfaser",
        "value": "0,60 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "81,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Fisch",
    "arguments": [
      "nährstoffreich und schmackhaft",
      "Hoher Wasseranteil für gesunden Wasserhaushalt",
      "Bio Qualität seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4710510.png"
    ],
    "related": [
      "bio-filet-mit-rind-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-huhn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-truthahn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-verschiedene-sorten-pate-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-lachs-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-huhn-truthahn-katze-nassfutter-yarrah"
    ]
  },
  {
    "slug": "bio-brockchen-huhn-405g-katze-nassfutter-yarrah",
    "artNr": "4710521",
    "name": "Bio Bröckchen Huhn 405g Katze Nassfutter Yarrah",
    "subtitle": "Zarte Bröckchen in Soße",
    "category": "katzen",
    "subcategory": "Nassfutter",
    "price": 3.39,
    "uvp": 3.39,
    "weight": "405 g",
    "rating": 4.9,
    "reviewCount": 51,
    "shortDescription": "Die 405g-Dose enthält 31% Hühnchen.",
    "description": "Bröckchen mit Huhn, Nessel und Tomate, geeignet für Katzen aller Rassen und Altersgruppen. Vollwertiges, nährstoffreiches und sehr schmackhaftes Nassfutter mit Bio-Fleisch für ihre Katze. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO.\nBei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen Eiweiße verwendet, um sicherzustellen, dass deine Katze genau das bekommt, was sie braucht. \nKatzen essen Bröckchen gerne, wenn sie in Soße eingelegt sind. Die kleinen Happen können Katzen mühelos aufnehmen und dadurch, dass das Aroma des Fleisches von der Soße aufgenommen wird, erhält das Nassfutter noch mehr Geschmack.",
    "ingredients": "35% Fleisch* und tierische Nebenerzeugnisse* (Huhn* 31%), Getreide* (Weizen* 6%), Mineralstoffe, Pflanzliche Nebenerzeugnisse* (Brennnessel* 0,2%, Tomate* 0,2%). * = aus kontrolliert biologischem Anbau, Skal 1301.",
    "additives": "Zusatzstoffe: Vitamin A (IE/kg) : 11, Vitamin D3 (IE/kg) : 14, Vitamin E (mg/kg) : 15, Taurin (mg/kg) : 45, Biotin (mcg/kg) : 2",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "8,00 %"
      },
      {
        "label": "Rohfett",
        "value": "5,00 %"
      },
      {
        "label": "Rohasche",
        "value": "2,00 %"
      },
      {
        "label": "Rohfaser",
        "value": "0,40 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "81,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Huhn",
    "arguments": [
      "nährstoffreich und schmackhaft",
      "Hoher Wasseranteil für gesunden Wasserhaushalt",
      "Bio Qualität seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4710521.png"
    ],
    "related": [
      "bio-filet-mit-rind-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-huhn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-truthahn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-verschiedene-sorten-pate-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-lachs-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-huhn-truthahn-katze-nassfutter-yarrah"
    ]
  },
  {
    "slug": "bio-brockchen-huhn-und-truthahn-405g-katze-nassfutter-yarrah",
    "artNr": "4710547",
    "name": "Bio Bröckchen Huhn und Truthahn 405g Katze Nassfutter Yarrah",
    "subtitle": "Zarte Bröckchen in Soße",
    "category": "katzen",
    "subcategory": "Nassfutter",
    "price": 3.39,
    "uvp": 3.39,
    "weight": "405 g",
    "rating": 4.5,
    "reviewCount": 77,
    "shortDescription": "Diese 405g-Dose enthält sowohl Hühnchen als auch Truthahn.",
    "description": "Schmackhafte Bröckchen von Huhn und Truthahn mit Nessel und Tomate, geeignet für Katzen aller Rassen und Altersgruppen. Vollwertiges, nährstoffreiches und sehr schmackhaftes Nassfutter mit Bio-Fleisch für ihre Katze. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO. Bei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen Eiweiße verwendet, um sicherzustellen, dass ihre Katze genau das bekommt, was sie braucht. Katzen essen Bröckchen gerne, wenn sie in Soße eingelegt sind. Die kleinen Happen können Katzen mühelos aufnehmen und dadurch, dass das Aroma des Fleisches von der Soße aufgenommen wird, erhält das Nassfutter noch mehr Geschmack.",
    "ingredients": "35% Fleisch* und tierische Nebenerzeugnisse* (Huhn* 31%, Truthahn* 4%), Getreide* (Weizen* 6%), Mineralstoffe, Pflanzliche Nebenerzeugnisse* (Brennnessel* 0,2%, Tomate* 0,2%). * = aus kontrolliert biologischem Anbau, Skal 1301.",
    "additives": "Zusatzstoffe: Vitamin A (IE/kg) : 11, Vitamin D3 (IE/kg) : 14, Vitamin E (mg/kg) : 15, Taurin (mg/kg) : 45, Biotin (mcg/kg) : 2",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "8,00 %"
      },
      {
        "label": "Rohfett",
        "value": "5,00 %"
      },
      {
        "label": "Rohasche",
        "value": "2,00 %"
      },
      {
        "label": "Rohfaser",
        "value": "0,40 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "81,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Truthahn",
    "arguments": [
      "Weiche Fleischbällchen",
      "Hoher Wasseranteil für gesunden Wasserhaushalt",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4710547.png"
    ],
    "related": [
      "bio-filet-mit-rind-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-huhn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-truthahn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-verschiedene-sorten-pate-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-lachs-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-huhn-truthahn-katze-nassfutter-yarrah"
    ]
  },
  {
    "slug": "bio-brockchen-huhn-und-rind-405g-katze-nassfutter-yarrah",
    "artNr": "4710548",
    "name": "Bio Bröckchen Huhn und Rind 405g Katze Nassfutter Yarrah",
    "subtitle": "Zarte Bröckchen in Soße",
    "category": "katzen",
    "subcategory": "Nassfutter",
    "price": 3.35,
    "uvp": 3.35,
    "weight": "405 g",
    "rating": 4.6000000000000005,
    "reviewCount": 78,
    "shortDescription": "Diese 405g-Dose enthält sowohl Hühnchen als auch Rind",
    "description": "Köstliche Bröckchen von Huhn und Rind mit Nessel und Tomate, geeignet für Katzen aller Rassen und Altersgruppen. Vollwertiges, nährstoffreiches und sehr schmackhaftes Nassfutter mit Bio-Fleisch für ihre Katze. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO. Bei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen Eiweiße verwendet, um sicherzustellen, dass ihre Katze genau das bekommt, was sie braucht. Katzen essen Bröckchen gerne, wenn sie in Soße eingelegt sind. Die kleinen Happen können Katzen mühelos aufnehmen und dadurch, dass das Aroma des Fleisches von der Soße aufgenommen wird, erhält das Nassfutter noch mehr Geschmack.",
    "ingredients": "35% Fleisch* und tierische Nebenerzeugnisse* (Huhn* 25%, Rind* 5%), Getreide* (Weizen* 6%), Mineralstoffe, Pflanzliche Nebenerzeugnisse* (Brennnessel* 0,2%, Tomate* 0,2%). * = aus kontrolliert biologischem Anbau, Skal 1301.",
    "additives": "Zusatzstoffe: Vitamin A (IE/kg) : 11, Vitamin D3 (IE/kg) : 14, Vitamin E (mg/kg) : 15, Taurin (mg/kg) : 45, Biotin (mcg/kg) : 2",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "8,00 %"
      },
      {
        "label": "Rohfett",
        "value": "5,00 %"
      },
      {
        "label": "Rohasche",
        "value": "2,00 %"
      },
      {
        "label": "Rohfaser",
        "value": "0,40 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "81,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Rind",
    "arguments": [
      "Weiche Fleischbällchen",
      "Hoher Wasseranteil für gesunden Wasserhaushalt",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4710548.png"
    ],
    "related": [
      "bio-filet-mit-rind-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-huhn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-truthahn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-verschiedene-sorten-pate-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-lachs-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-huhn-truthahn-katze-nassfutter-yarrah"
    ]
  },
  {
    "slug": "bio-brockchen-huhn-und-truthahn-100g-katze-nassfutter-yarrah",
    "artNr": "4710572",
    "name": "Bio Bröckchen Huhn und Truthahn 100g Katze Nassfutter Yarrah",
    "subtitle": "Zarte Bröckchen in Soße",
    "category": "katzen",
    "subcategory": "Nassfutter",
    "price": 1.45,
    "uvp": 1.45,
    "weight": "100 g",
    "rating": 4.6000000000000005,
    "reviewCount": 102,
    "shortDescription": "Diese Aluschale enthält 32% Huhn und 10% Truthahn.",
    "description": "Schmackhafte getreidefreie Bröckchen mit Huhn und Truthahn mit Aloe vera, geeignet für Katzen aller Rassen und Altersgruppen. \nVollwertiges, nährstoffreiches und sehr schmackhaftes Nassfutter mit Bio-Fleisch für Ihre Katze. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO. \nBei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen Eiweiße verwendet, um sicherzustellen, dass Ihre Katze genau das bekommt, was sie braucht.",
    "ingredients": "55% Brühe* (Wasser, 0,1% Liebstöckel*, 0,1% Hühnermehl*),45% Brocken,(28% Hühnerfleisch*, 26% Hühnerkarkasse *, 19% Putenfleisch*, 11% Geflügelleber*, Wasser, 3% Aloe Vera aus getrockneter Aloe Vera*, 2% Kartoffelstärke*, 2% Sojaproteinpulver*, 2% Mineralstoffe. * =aus kontrolliert biologischem Anbau",
    "additives": "Zusatzstoffe: , Vitamin D3 (IE/kg) : 225, Vitamin E (mg/kg) : 25, Taurin (mg/kg) : 425, Biotin (mcg/kg) : 1, Vitamin B1 (mg/kg) : 5, Vitamin B2 (mg/kg) : 3.9, Vitamin B6 (mg/kg) : 3.9, Vitamin B12 (mcg/kg) : 19.6",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "7,50 %"
      },
      {
        "label": "Rohfett",
        "value": "5,50 %"
      },
      {
        "label": "Rohasche",
        "value": "2,00 %"
      },
      {
        "label": "Rohfaser",
        "value": "0,40 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "84,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Huhn",
    "arguments": [
      "Weiche Fleischbällchen",
      "Hoher Wasseranteil für gesunden Wasserhaushalt",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4710572.png"
    ],
    "related": [
      "bio-filet-mit-rind-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-huhn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-truthahn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-verschiedene-sorten-pate-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-lachs-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-huhn-truthahn-katze-nassfutter-yarrah"
    ]
  },
  {
    "slug": "bio-brockchen-huhn-und-rind-100g-katze-nassfutter-yarrah",
    "artNr": "4710573",
    "name": "Bio Bröckchen Huhn und Rind 100g Katze Nassfutter Yarrah",
    "subtitle": "Zarte Bröckchen in Soße",
    "category": "katzen",
    "subcategory": "Nassfutter",
    "price": 1.45,
    "uvp": 1.45,
    "weight": "100 g",
    "rating": 4.7,
    "reviewCount": 103,
    "shortDescription": "Diese Aluschale enthält sowohl Huhn als auch Truthahn.",
    "description": "Getreidefreie Bröckchen mit Rind mit Thymian und Petersilie, geeignet für Katzen aller Rassen und Altersgruppen. Vollwertiges, nährstoffreiches und sehr schmackhaftes Nassfutter mit Bio-Fleisch für Ihre Katze. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO. Bei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen Eiweiße verwendet, um sicherzustellen, dass Ihre Katze genau das bekommt, was sie braucht.\nKatzen essen Bröckchen gerne, wenn sie in Soße eingelegt sind. Die kleinen Happen können Katzen mühelos aufnehmen und dadurch, dass das Aroma des Fleisches von der Soße aufgenommen wird, erhält das Nassfutter noch mehr Geschmack.",
    "ingredients": "55% Brühe* (Wasser, 2% Thymian aus getrocknetem Thymian*, 1,2% Petersilie aus getrockneter Petersilie*, 0,1% Liebstöckel*, 0,1% Hühnermehl*), 45% Brocken (35% Hühnerfleisch*, 26% Hühnerkarkasse* 13% Rinderlunge*, 11% Rinderleber*, Wasser, 2% Kartoffelstärke*, 2% Sojaproteinpulver*, 2% Mineralstoffe). *= aus kontrolliert biologischem Anbau.",
    "additives": "Zusatzstoffe: , Vitamin D3 (IE/kg) : 225, Vitamin E (mg/kg) : 25, Taurin (mg/kg) : 425, Biotin (mcg/kg) : 1, Vitamin B1 (mg/kg) : 5, Vitamin B2 (mg/kg) : 3.9, Vitamin B6 (mg/kg) : 3.9, Vitamin B12 (mcg/kg) : 19.6",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "7,50 %"
      },
      {
        "label": "Rohfett",
        "value": "4,50 %"
      },
      {
        "label": "Rohasche",
        "value": "2,00 %"
      },
      {
        "label": "Rohfaser",
        "value": "0,40 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "83,50 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Rind",
    "arguments": [
      "Weiche Fleischbällchen",
      "Hoher Wasseranteil für gesunden Wasserhaushalt",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4710573.png"
    ],
    "related": [
      "bio-filet-mit-rind-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-huhn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-truthahn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-verschiedene-sorten-pate-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-lachs-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-huhn-truthahn-katze-nassfutter-yarrah"
    ]
  },
  {
    "slug": "bio-brockchen-mit-fisch-100g-katze-nassfutter-yarrah",
    "artNr": "4710574",
    "name": "Bio Bröckchen mit Fisch 100g Katze Nassfutter Yarrah",
    "subtitle": "Zarte Bröckchen in Soße",
    "category": "katzen",
    "subcategory": "Nassfutter",
    "price": 1.45,
    "uvp": 1.45,
    "weight": "100 g",
    "rating": 4.800000000000001,
    "reviewCount": 104,
    "shortDescription": "Diese Aluschale enthält MSC-Hering. MSC-Hering ist reich an Omega-3- und Omega-6-Fettsäuren, hat einen entzündungshemmenden Effekt auf die Haut und auf das Fell und trägt zur Beweglichkeit der Gelenke bei. Das enthaltene biologische Spirulina enthält Vitamin B12, Calcium, Eisen, Zink, Magnesium, Kalium und Aminosäuren  für eine rundum gesunde Ernährung.",
    "description": "Biologische getreidefreie Fischbröckchen mit MSC-Hering und biologischer Spirulina, geeignet für Katzen aller Rassen und Altersgruppen. \nVollwertiges, nährstoffreiches und sehr schmackhaftes Nassfutter mit Bio-Fleisch für Ihre Katze. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO. \nBei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen Eiweiße verwendet, um sicherzustellen, dass Ihre Katze genau das bekommt, was sie braucht. \nKatzen essen Bröckchen gerne, wenn sie in Soße eingelegt sind. Die kleinen Happen können Katzen mühelos aufnehmen und dadurch, dass das Aroma des Fleisches von der Soße aufgenommen wird, erhält das Nassfutter noch mehr Geschmack.",
    "ingredients": "55% Brühe*(Wasser, 0,1% Liebstöckel*, 0,1% Hühnermehl*), 45% Brocken (30% Hühnerfleisch*, 26% Hühnerkarkasse*, 8% MSC¹-Hering, 8% Hühnerleber*, 8% Hühnerorgan-Mix*,Wasser, 2% Kartoffelstärke*, 2% Sojaproteinpulver*, 2% Mineralstoffe, 0,2% getrocknete Spirulina*). *= aus kontrolliert biologischem Anbau. ¹Aus einer MSC-zertifizierten nachhaltigen Fischerei (www.msc.org/de | www.msc.org/ch)",
    "additives": "Zusatzstoffe: , Vitamin D3 (IE/kg) : 225, Vitamin E (mg/kg) : 25, Taurin (mg/kg) : 425, Biotin (mcg/kg) : 1, Vitamin B1 (mg/kg) : 5, Vitamin B2 (mg/kg) : 3.9, Vitamin B6 (mg/kg) : 3.9, Vitamin B12 (mcg/kg) : 19.6",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "7,00 %"
      },
      {
        "label": "Rohfett",
        "value": "4,50 %"
      },
      {
        "label": "Rohasche",
        "value": "2,00 %"
      },
      {
        "label": "Rohfaser",
        "value": "0,40 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "84,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Fisch",
    "arguments": [
      "Weiche Fleischbällchen",
      "Hoher Wasseranteil für gesunden Wasserhaushalt",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4710574.png"
    ],
    "related": [
      "bio-filet-mit-rind-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-huhn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-truthahn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-verschiedene-sorten-pate-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-lachs-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-huhn-truthahn-katze-nassfutter-yarrah"
    ]
  },
  {
    "slug": "bio-pate-huhn-und-rind-100g-katze-nassfutter-yarrah",
    "artNr": "4710576",
    "name": "Bio Pate Huhn und Rind 100g Katze Nassfutter Yarrah",
    "subtitle": "getreidefreie Pastete mit Rind und Huhn",
    "category": "katzen",
    "subcategory": "Nassfutter",
    "price": 1.45,
    "uvp": 1.45,
    "weight": "100 g",
    "rating": 4.4,
    "reviewCount": 106,
    "shortDescription": "Diese Aluschale enthält 30% Rind und 26% Huhn.",
    "description": "Getreidefreie Pastete mit Rind, Huhn und Zichorie, geeignet für Katzen aller Rassen und Altersgruppen. Vollwertiges, \nnährstoffreiches und sehr schmackhaftes Nassfutter mit Bio-Fleisch für Ihre Katze. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO. \nBei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen Eiweiße verwendet, um sicherzustellen, dass Ihre Katze genau das bekommt, was sie braucht.",
    "ingredients": "56% Fleisch* und tierische Nebenerzeugnisse* (Rind* 30%, Huhn* 26%), Mineralstoffe, Pflanzliche Nebenerzeugnisse* (0,5% von getrocknete Zichorie*), Öle* und Fette* (Sonnenblumenöl*). * = biologisch.",
    "additives": "Zusatzstoffe: , Vitamin D3 (IE/kg) : 25, Vitamin E (mg/kg) : 3, Taurin (mg/kg) : 45, Biotin (mcg/kg) : 1, Vitamin B1 (mg/kg) : 5, Vitamin B2 (mg/kg) : 3.9, Vitamin B6 (mg/kg) : 3.9, Vitamin B12 (mcg/kg) : 19.6",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "10,00 %"
      },
      {
        "label": "Rohfett",
        "value": "6,00 %"
      },
      {
        "label": "Rohasche",
        "value": "2,00 %"
      },
      {
        "label": "Rohfaser",
        "value": "0,50 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "80,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Rind",
    "arguments": [
      "Der Inhalt der 100g-Aluschale ist eine ideale Einzelportion für Katzen.",
      "Hoher Wasseranteil für gesunden Wasserhaushalt",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4710576.png"
    ],
    "related": [
      "bio-filet-mit-rind-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-huhn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-truthahn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-verschiedene-sorten-pate-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-lachs-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-huhn-truthahn-katze-nassfutter-yarrah"
    ]
  },
  {
    "slug": "bio-pate-huhn-und-truthahn-100g-katze-nassfutter-yarrah",
    "artNr": "4710577",
    "name": "Bio Pate Huhn und Truthahn 100g Katze Nassfutter Yarrah",
    "subtitle": "getreidefreie Bröckchen mit Huhn und Truthahn",
    "category": "katzen",
    "subcategory": "Nassfutter",
    "price": 1.45,
    "uvp": 1.45,
    "weight": "100 g",
    "rating": 4.5,
    "reviewCount": 107,
    "shortDescription": "Diese Aluschale enthält 32% Huhn und 10% Truthahn.",
    "description": "Getreidefreie Bröckchen mit Huhn und Truthahn mit Aloe vera, geeignet für Katzen aller Rassen und Altersgruppen. Vollwertiges, nährstoffreiches und sehr schmackhaftes Nassfutter mit Bio-Fleisch für Ihre Katze. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO. \nBei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen Eiweiße verwendet, um sicherzustellen, dass Ihre Katze genau das bekommt, was sie braucht.",
    "ingredients": "57% Fleisch* und tierische Nebenerzeugnisse* (Huhn* 32%, Rind* 15%, Truthahn* 10%), Pflanzliche Nebenerzeugnisse* (1,5% von getrocknete Aloe vera*), Mineralstoffe, Öle* und Fette* (Sonnenblumenöl*). * = biologisch.",
    "additives": "Zusatzstoffe: , Vitamin D3 (IE/kg) : 25, Vitamin E (mg/kg) : 3, Taurin (mg/kg) : 45, Biotin (mcg/kg) : 1, Vitamin B1 (mg/kg) : 5, Vitamin B2 (mg/kg) : 3.9, Vitamin B6 (mg/kg) : 3.9, Vitamin B12 (mcg/kg) : 19.6",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "10,00 %"
      },
      {
        "label": "Rohfett",
        "value": "6,50 %"
      },
      {
        "label": "Rohasche",
        "value": "2,00 %"
      },
      {
        "label": "Rohfaser",
        "value": "0,40 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "80,50 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Truthahn",
    "arguments": [
      "Der Inhalt der 100g-Aluschale ist eine ideale Einzelportion für Katzen.",
      "Hoher Wasseranteil für gesunden Wasserhaushalt",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4710577.png"
    ],
    "related": [
      "bio-filet-mit-rind-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-huhn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-truthahn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-verschiedene-sorten-pate-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-lachs-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-huhn-truthahn-katze-nassfutter-yarrah"
    ]
  },
  {
    "slug": "bio-pate-mit-lachs-100g-katze-nassfutter-yarrah",
    "artNr": "4710578",
    "name": "Bio Pate mit Lachs 100g Katze Nassfutter Yarrah",
    "subtitle": "getreidefreie Pastete mit Lachs",
    "category": "katzen",
    "subcategory": "Nassfutter",
    "price": 1.45,
    "uvp": 1.45,
    "weight": "100 g",
    "rating": 4.6000000000000005,
    "reviewCount": 108,
    "shortDescription": "Diese Aluschale enthält MSC-Lachs. MSC-Lachs ist reich an Omega-3- und Omega-6-Fettsäuren, hat einen entzündungshemmenden Effekt auf die Haut und auf das Fell und trägt zur Beweglichkeit der Gelenke bei.",
    "description": "Getreidefreie Pastete mit Lachs und Algen, geeignet für Katzen aller Rassen und Altersgruppen. Ein Festmahl für Katzen! Vollwertiges, nährstoffreiches und sehr schmackhaftes Nassfutter mit Bio-Fleisch für Ihre Katze. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO. Bei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen Eiweiße verwendet, um sicherzustellen, dass Ihre Katze genau das bekommt, was sie braucht.",
    "ingredients": "37% Huhn* (Fleisch*, Karkasse*, Herz*, Niere*, Mehl*, Leber*), 36% Brühe* (Wasser, Liebstöckel*, Hühnermehl*), 15% Rind* (Lunge*), 4% Lachs (MSC¹), 0,5% getrockneten Meeresalgen*, Mineralstoffe. *= aus kontrolliert biologischem Anbau. ¹Aus einer MSC-zertifizierten nachhaltigen Fischerei. www.msc.org/de",
    "additives": "Zusatzstoffe: , Vitamin D3 (IE/kg) : 25, Vitamin E (mg/kg) : 3, Taurin (mg/kg) : 45, Biotin (mcg/kg) : 1, Vitamin B1 (mg/kg) : 5, Vitamin B2 (mg/kg) : 3.9, Vitamin B6 (mg/kg) : 3.9, Vitamin B12 (mcg/kg) : 19.6",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "11,00 %"
      },
      {
        "label": "Rohfett",
        "value": "5,50 %"
      },
      {
        "label": "Rohasche",
        "value": "2,00 %"
      },
      {
        "label": "Rohfaser",
        "value": "0,40 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "80,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Lachs",
    "arguments": [
      "Der Inhalt der 100g-Aluschale ist eine ideale Einzelportion für Katzen.",
      "Hoher Wasseranteil für gesunden Wasserhaushalt",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4710578.png"
    ],
    "related": [
      "bio-filet-mit-rind-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-huhn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-truthahn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-verschiedene-sorten-pate-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-lachs-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-huhn-truthahn-katze-nassfutter-yarrah"
    ]
  },
  {
    "slug": "bio-kausticks-33g-3x11g-hund-snack-yarrah",
    "artNr": "4710654",
    "name": "Bio Kausticks 33g (3x11g) Hund Snack Yarrah",
    "subtitle": "Einzeln verpackter Kausnack",
    "category": "snacks",
    "subcategory": "Snack",
    "price": 2.29,
    "uvp": 2.29,
    "weight": "33 g",
    "rating": 4.4,
    "reviewCount": 184,
    "shortDescription": "Bio Hund Kausticks mit Spirulina & Seetang",
    "description": "Leckerer Hundesnack, bestehend aus drei Kaustangen mit Rind, mit einem Gesamtfleischanteil von 95%, geeignet für Hunde aller Rassen und Altersgruppen, sowohl für Welpen als auch für ältere Hunde. Eine echte Belohnung für ihren Hund! Ein sehr leckerer Hundesnack mit Bio-Fleisch für deinen Hund. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO. Hunde lieben die Kaustangen, die in einem Stück oder in zerkleinerter Form angeboten werden können.",
    "ingredients": "77,8% Rinderklein* und Rinderherz*, 9,6% Schweinegrieben*, 7,6% von getrocknetes Huhn*, Weizen*, Mais*, Salz, Sanddorn*, Meeresalge*, Spirulina*. * = biologisch.",
    "additives": null,
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "43,00 %"
      },
      {
        "label": "Rohfett",
        "value": "34,00 %"
      },
      {
        "label": "Rohasche",
        "value": "7,00 %"
      },
      {
        "label": "Rohfaser",
        "value": "2,10 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "14,70 %"
      }
    ],
    "feedingGuide": "Snacks sind kein Hauptfutter und sollten daher immer nur in kleineren Mengen benutzt werden.",
    "storage": "Kühl und trocken lagern",
    "flavor": null,
    "arguments": [
      "95% Fleischanteil",
      "Bio",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#7c3a2e",
    "images": [
      "/images/products/4710654.png"
    ],
    "related": [
      "bio-mini-snack-50g-katze-snack-yarrah",
      "bio-snack-mini-bites-100g-hund-snack-yarrah",
      "bio-kausticks-15g-3x5g-katze-snack-yarrah",
      "bio-kekse-vega-fur-kleinere-hunde-mehrfarbig-250g-hund-keks-yarrah",
      "bio-kekse-vega-fur-grossere-hunde-500g-hund-keks-yarrah"
    ]
  },
  {
    "slug": "bio-kausticks-15g-3x5g-katze-snack-yarrah",
    "artNr": "4710655",
    "name": "Bio Kausticks 15g (3x5g) Katze Snack Yarrah",
    "subtitle": "Einzeln verpackter Kausnack",
    "category": "snacks",
    "subcategory": "Snack",
    "price": 1.79,
    "uvp": 1.79,
    "weight": "15 g",
    "rating": 4.5,
    "reviewCount": 185,
    "shortDescription": "Bio Katzen Kausticks mit Spirulina & Seetang",
    "description": "Leckerer Katzensnack, bestehend aus drei Kaustangen mit Huhn und MSC-Fisch, mit einem Fleisch-/Fischanteil von 95%, geeignet für Katzen aller Rassen und Altersgruppen. Eine echte Belohnung für ihre Katze! Sehr schmackhafter Katzensnack mit Bio-Fleisch für ihre Katze. Rein natürliches Futter.. Katzen lieben diese Kaustangen. Sie können in einem Stück oder in zerkleinerter Form angeboten werden.",
    "ingredients": "80% Rinderklein* und Rinderherz*, 10% Schweinegrieben*, 4% von getrockneter Fisch (MSC¹), 1% von getrocknetes Huhn*, Weizen*, Mais*, Salz, Sanddorn*, Meeresalge*, Spirulina*. * = biologisch. ¹Aus einer MSC-zertifizierten nachhaltigen Fischerei (www.msc.org/de | www.msc.org/ch).",
    "additives": "Zusatzstoffe: , Vitamin D3 (IE/kg) : 3",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "43,00 %"
      },
      {
        "label": "Rohfett",
        "value": "34,00 %"
      },
      {
        "label": "Rohasche",
        "value": "7,00 %"
      },
      {
        "label": "Rohfaser",
        "value": "2,10 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "14,70 %"
      }
    ],
    "feedingGuide": "Snacks sind kein Hauptfutter und sollten daher immer nur in kleineren Mengen benutzt werden.",
    "storage": "Kühl und trocken lagern",
    "flavor": null,
    "arguments": [
      "95% Fleischanteil",
      "Bio",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#7c3a2e",
    "images": [
      "/images/products/4710655.png"
    ],
    "related": [
      "bio-mini-snack-50g-katze-snack-yarrah",
      "bio-snack-mini-bites-100g-hund-snack-yarrah",
      "bio-kausticks-33g-3x11g-hund-snack-yarrah",
      "bio-kekse-vega-fur-kleinere-hunde-mehrfarbig-250g-hund-keks-yarrah",
      "bio-kekse-vega-fur-grossere-hunde-500g-hund-keks-yarrah"
    ]
  },
  {
    "slug": "bio-adult-sterilisierte-katzen-getreidefrei-6kg-katze-trockenfutter-yarrah",
    "artNr": "4717109",
    "name": "Bio Adult sterilisierte Katzen getreidefrei 6kg Katze Trockenfutter Yarrah",
    "subtitle": "Bio Katze Trockenfutter getreidefrei für sterilisierte Katze Huhn und Fisch (MSC)",
    "category": "katzen",
    "subcategory": "Trockenfutter",
    "price": 74.59,
    "uvp": 74.59,
    "weight": "6 kg",
    "rating": 4.9,
    "reviewCount": 139,
    "shortDescription": "Getreidefreies Trockenfutter mit Bio-Huhn, MSC-Fisch, Erbsen, Baobab und Algen",
    "description": "Dank des niedrigeren Fettgehalts ist das Futter besonders für kastrierte und sterilisierte Katzen geeignet, die zur Fettleibigkeit neigen. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit für ihre sterilisierte Katze. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide und GVO. Bei der Herstellung werden mit größter Sorgfalt nur die am leichtesten verdaulichen Eiweiße verwendet, um sicherzustellen, dass ihre Katze genau das bekommt, was sie braucht.",
    "ingredients": "Huhn getrocknet* (18%), Tapioka*, grüne Erbsen*, gelbe Erbsen*, Sojabohnen*, Kartoffelprotein*, Sonnenblumenkernschalen*, MSC Hering getrocknet¹ (4,5%), Baobab*, Hühnerfett*, Bierhefe, Mineralstoffe, Meeresalgen getrocknet*. * = aus kontrolliert biologischem Anbau. ¹Aus einer MSC-zertifizierten nachhaltigen Fischerei. www.msc.org/de. 95,4% der landwirtschaftlichen Rohstoffe stammen aus ökologischer Landwirtschaft.",
    "additives": "Zusatzstoffe Vitamin A (retinol) (IE/kg)18000, Vitamin B1 (mg/kg)11,13, Vitamin B2 (mg/kg)22,26, Vitamin B6 (mg/kg)12,25, Vitamin B12(mcg/kg) 116,87, Vitamin D3 (IE/kg) 1400, Vitamin E / Vitamine E / Vitamina E (mg/kg) 325, Taurin (mg/kg) 2600, DL-Methionin 1870, Spurenelemente Jod (mg/kg) 1,7, Mangan (mg/kg) 33, Eisen (mg/kg) 53, Kupfer (mg/kg) 5,5, Zink (mg/kg)67, Selenium (mg/kg) 0,1",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "31,50 %"
      },
      {
        "label": "Rohfett",
        "value": "14,50 %"
      },
      {
        "label": "Rohasche",
        "value": "6,40 %"
      },
      {
        "label": "Rohfaser",
        "value": "4,30 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "8,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken lagern",
    "flavor": "Huhn",
    "arguments": [
      "vollwertig und nährstoffreich",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#3d6b54",
    "images": [
      "/images/products/4717109.png"
    ],
    "related": [
      "bio-adult-huhn-800g-katze-trockenfutter-yarrah",
      "bio-adult-huhn-2-4kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-6kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-10kg-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-800g-katze-trockenfutter-yarrah",
      "bio-adult-huhn-und-fisch-msc-2-4kg-katze-trockenfutter-yarrah"
    ]
  },
  {
    "slug": "bio-pate-mit-huhn-und-rind-150g-hund-nassfutter-yarrah",
    "artNr": "4790283",
    "name": "Bio Pate mit Huhn und Rind 150g Hund Nassfutter Yarrah",
    "subtitle": "getreidefreies Patè",
    "category": "hunde",
    "subcategory": "Nassfutter",
    "price": 1.79,
    "uvp": 1.79,
    "weight": "150 g",
    "rating": 4.7,
    "reviewCount": 63,
    "shortDescription": "Diese 150g-Aluschalenmahlzeit enthält 35% Bio-Rind und 20% Bio-Huhn.",
    "description": "Saftige, getreidefreie Pastete mit biologischem Rind, biologischem Huhn und Spirulina. Eignet sich für Hunde aller Rassen und Altersgruppen, sowohl für Welpen als auch für ältere Hunde. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit mit biologischem Fleisch für ihren Hund. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide oder GVO und mit den am leichtesten verdaulichen Eiweißen, um sicherzustellen, dass iht Hund genau das bekommt, was er braucht.",
    "ingredients": "55% Fleisch* und tierische Nebenerzeugnisse* (Rind* 35%, Huhn* 20%), Algen* (1% von getrocknete Spirulina*), Mineralstoffe, Öle* und Fette* (Sonnenblumenöl*). * = biologisch.",
    "additives": "Zusatzstoffe: , Vitamin D3 (IE/kg) : 275, Vitamin E (mg/kg) : 3, Biotin (mcg/kg) : 5, Vitamin B2 (mg/kg) : 5, Vitamin B6 (mg/kg) : 3, Vitamin B12 (mcg/kg) : 2",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "9,50 %"
      },
      {
        "label": "Rohfett",
        "value": "6,00 %"
      },
      {
        "label": "Rohasche",
        "value": "2,00 %"
      },
      {
        "label": "Rohfaser",
        "value": "0,50 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "81,50 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Rind",
    "arguments": [
      "nährstoffreich und schmackhaft",
      "Hoher Wasseranteil für gesunden Wasserhaushalt",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4790283.png"
    ],
    "related": [
      "bio-vega-getreidefrei-vegetarisch-380g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-405g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-820g-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-verschiedene-sorten-pate-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-bio-truthahn-aloe-vera-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-rind-spirulina-hund-nassfutter-yarrah"
    ]
  },
  {
    "slug": "bio-pate-mit-huhn-150g-hund-nassfutter-yarrah",
    "artNr": "4790284",
    "name": "Bio Pate mit Huhn 150g Hund Nassfutter Yarrah",
    "subtitle": "getreidefreies Patè",
    "category": "hunde",
    "subcategory": "Nassfutter",
    "price": 1.79,
    "uvp": 1.79,
    "weight": "150 g",
    "rating": 4.800000000000001,
    "reviewCount": 64,
    "shortDescription": "Diese 150g-Aluschalenmahlzeit enthält 40% Bio-Huhn.",
    "description": "Saftige, getreidefreie Pastete mit biologischem Rind, biologischem Huhn und Spirulina. Eignet sich für Hunde aller Rassen und Altersgruppen, sowohl für Welpen als auch für ältere Hunde. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit mit biologischem Fleisch für ihren Hund. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide oder GVO und mit den am leichtesten verdaulichen Eiweißen, um sicherzustellen, dass iht Hund genau das bekommt, was er braucht.",
    "ingredients": "55% Fleisch* und tierische Nebenerzeugnisse* (Huhn* 40%, Rind* 15%), Algen* (2% von getrockneten Meeresalgen*), Mineralstoffe, Öle* und Fette* (Sonnenblumenöl*). * = biologisch.",
    "additives": "Zusatzstoffe: , Vitamin D3 (IE/kg) : 275, Vitamin E (mg/kg) : 3, Biotin (mcg/kg) : 5, Vitamin B2 (mg/kg) : 5, Vitamin B6 (mg/kg) : 3, Vitamin B12 (mcg/kg) : 2",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "9,50 %"
      },
      {
        "label": "Rohfett",
        "value": "7,50 %"
      },
      {
        "label": "Rohasche",
        "value": "2,00 %"
      },
      {
        "label": "Rohfaser",
        "value": "0,40 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "80,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Huhn",
    "arguments": [
      "nährstoffreich und schmackhaft",
      "Hoher Wasseranteil für gesunden Wasserhaushalt",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4790284.png"
    ],
    "related": [
      "bio-vega-getreidefrei-vegetarisch-380g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-405g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-820g-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-verschiedene-sorten-pate-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-bio-truthahn-aloe-vera-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-rind-spirulina-hund-nassfutter-yarrah"
    ]
  },
  {
    "slug": "bio-pate-mit-huhn-und-truthahn-150g-hund-nassfutter-yarrah",
    "artNr": "4790285",
    "name": "Bio Pate mit Huhn und Truthahn 150g Hund Nassfutter Yarrah",
    "subtitle": "getreidefreies Patè",
    "category": "hunde",
    "subcategory": "Nassfutter",
    "price": 1.79,
    "uvp": 1.79,
    "weight": "150 g",
    "rating": 4.9,
    "reviewCount": 65,
    "shortDescription": "Diese 150g-Aluschalenmahlzeit enthält 30% Bio-Huhn und 10% Bio-Truthahn",
    "description": "Sehr schmackhafte, getreidefreie Pastete mit biologischem Huhn und Truthahn und zugesetzter Aloe vera. Eignet sich für Hunde aller Rassen und Altersgruppen, sowohl für Welpen als auch für ältere Hunde. Eine vollwertige, nährstoffreiche und sehr schmackhafte Mahlzeit mit biologischem Fleisch für ihren Hund. Rein natürliches Futter  ohne künstliche Zusatzstoffe, Pestizide oder GVO und mit den am leichtesten verdaulichen Eiweißen, um sicherzustellen, dass ihr Hund genau das bekommt, was er braucht.",
    "ingredients": "55% Fleisch* und tierische Nebenerzeugnisse* (Huhn* 30%, Rind* 15%, Truthahn* 10%), Pflanzliche Nebenerzeugnisse* (1,5% von getrocknete Aloe vera*), Mineralstoffe, Öle* und Fette* (Sonnenblumenöl*). * = biologisch.",
    "additives": "Zusatzstoffe: , Vitamin D3 (IE/kg) : 275, Vitamin E (mg/kg) : 3, Biotin (mcg/kg) : 5, Vitamin B2 (mg/kg) : 5, Vitamin B6 (mg/kg) : 3, Vitamin B12 (mcg/kg) : 2",
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "10,00 %"
      },
      {
        "label": "Rohfett",
        "value": "6,50 %"
      },
      {
        "label": "Rohasche",
        "value": "2,00 %"
      },
      {
        "label": "Rohfaser",
        "value": "0,40 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "81,00 %"
      }
    ],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Truthahn",
    "arguments": [
      "nährstoffreich und schmackhaft",
      "Hoher Wasseranteil für gesunden Wasserhaushalt",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4790285.png"
    ],
    "related": [
      "bio-vega-getreidefrei-vegetarisch-380g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-405g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-820g-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-verschiedene-sorten-pate-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-bio-truthahn-aloe-vera-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-rind-spirulina-hund-nassfutter-yarrah"
    ]
  },
  {
    "slug": "bio-kekse-vega-fur-grossere-hunde-500g-hund-keks-yarrah",
    "artNr": "4790715",
    "name": "Bio Kekse Vega für größere Hunde 500g Hund Keks Yarrah",
    "subtitle": "Vegetarische Kekse mit Spinat, Algen und Spirulina",
    "category": "snacks",
    "subcategory": "Keks",
    "price": 6.09,
    "uvp": 6.09,
    "weight": "500 g",
    "rating": 4.7,
    "reviewCount": 245,
    "shortDescription": "Dieser Hundesnack ist sowohl vegetarisch als auch vegan und enthält weder Fleisch noch tierische Nebenprodukte. Biologischer Spinat ist reich an Vitamin A und C und enthält Lutein und Flavonoide, die förderlich sind für die Augen und die Haut des Hundes.",
    "description": "Leckere vegetarische Hundekekse. Aufgrund der Größe des Snacks, eignet er sich optimal für größere Hunde. In zerbrochener Form kann er aber auch kleineren Hunden angeboten werden. Geeignet für Hunde, die tierische Eiweiße nur schwer verdauen können oder für Herrchen/Frauchen, die ihrem Hund einen fleischlosen Snack geben möchten. Dieser Snack ist sowohl vegetarisch als auch vegan, enthält also weder Fleisch noch tierische Nebenprodukte und darüber hinaus keine künstlichen Zusatzstoffe, Pestizide und GVO.",
    "ingredients": "Bio-Weizen, Bio-Mais,Bio-Glukosesirup aus Mais, Zellulose, Bio-Sonnenblumenöl,Kalzium, Bio-Spinatpulver,Salz, Bio-Malzpulver,Bierhefen, getrocknete Bio-Meeresalgen, getrocknete Bio-Spirulina.",
    "additives": null,
    "nutrition": [
      {
        "label": "Rohprotein",
        "value": "8,80 %"
      },
      {
        "label": "Rohfett",
        "value": "3,70 %"
      },
      {
        "label": "Rohasche",
        "value": "3,70 %"
      },
      {
        "label": "Rohfaser",
        "value": "3,40 %"
      },
      {
        "label": "Feuchtigkeit",
        "value": "9,50 %"
      }
    ],
    "feedingGuide": "Kekse und Snacks sind kein Hauptfutter und sollten daher immer nur in kleineren Mengen benutzt werden.",
    "storage": "Kühl und trocken lagern",
    "flavor": null,
    "arguments": [
      "Die zugesetzten biologischen Algen enthalten Vitamin A, D und E sowie Mineralstoffe und sind ein guter Eiweißlieferant. Algen tragen zu einem gleichmäßigen Stuhlgang sowie zu einem schönen Fell und dehnfähigen Muskeln bei.",
      "Biologisches Spirulina enthält Vitamin B12, Calcium, Eisen, Zink, Magnesium, Kalium und Aminosäuren  für eine rundum gesunde Ernährung. Es wirkt sich auch positiv auf den Blutzuckerspiegel aus und stärkt die Knochen.",
      "Vegetarischer Snack"
    ],
    "badges": [
      "bio",
      "vegan"
    ],
    "swatch": "#7c3a2e",
    "images": [
      "/images/products/4790715.png"
    ],
    "related": [
      "bio-kekse-vega-fur-kleinere-hunde-mehrfarbig-250g-hund-keks-yarrah",
      "bio-mini-snack-50g-katze-snack-yarrah",
      "bio-snack-mini-bites-100g-hund-snack-yarrah",
      "bio-kausticks-33g-3x11g-hund-snack-yarrah",
      "bio-kausticks-15g-3x5g-katze-snack-yarrah"
    ]
  },
  {
    "slug": "48er-set-bio-vega-getreidefrei-vegetarisch-380g-hund-nassfutter-yarrah",
    "artNr": "4707166V",
    "name": "48er-Set Bio VEGA (getreidefrei vegetarisch) 380g Hund Nassfutter Yarrah",
    "subtitle": "Vollwertige vegetarische Mahlzeit",
    "category": "hunde",
    "subcategory": "Nassfutter",
    "price": 205.92,
    "uvp": 205.92,
    "weight": "18240 g",
    "rating": 4.800000000000001,
    "reviewCount": 196,
    "shortDescription": "Diese 380g-Dose enthält weder Fleisch noch tierische Nebenprodukte. Biologische Sojabohnen sind die Hauptzutat und ein guter Eiweißlieferant.",
    "description": "Vorrats-Set zum Sparen",
    "ingredients": "Siehe in der Produktliste in diesem Set",
    "additives": "Siehe in der Produktliste in diesem Set",
    "nutrition": [],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Soja",
    "arguments": [
      "Die zugesetzten biologischen Cranberries können helfen, das Risiko des Auftretens einer Harnwegsinfektion oder Blasenentzündung (Blaseninfektion) zu verringern",
      "Die Soja-Bröckchen werden mit Apfelkonzentrat gesüßt und schmecken dadurch noch besser",
      "Dank des hohen Wasseranteils sorgt diese Mahlzeit für einen gesunden Wasserhaushalt."
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4707166V.png"
    ],
    "related": [
      "bio-vega-getreidefrei-vegetarisch-380g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-405g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-820g-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-verschiedene-sorten-pate-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-bio-truthahn-aloe-vera-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-rind-spirulina-hund-nassfutter-yarrah"
    ]
  },
  {
    "slug": "48er-set-bio-brockchen-mit-huhn-und-rind-405g-hund-nassfutter-yarrah",
    "artNr": "4707177V",
    "name": "48er-Set Bio Bröckchen mit Huhn und Rind 405g Hund Nassfutter Yarrah",
    "subtitle": "Saftige Bröckchen in eigener Soße",
    "category": "hunde",
    "subcategory": "Nassfutter",
    "price": 160.8,
    "uvp": 160.8,
    "weight": "19440 g",
    "rating": 4.7,
    "reviewCount": 207,
    "shortDescription": "Die Bröckchen können Hunde mühelos aufnehmen und dadurch, dass das Aroma des Fleisches von der Soße aufgenommen wird, erhält das Nassfutter noch mehr Geschmack.",
    "description": "Vorrats-Set zum Sparen",
    "ingredients": "Siehe in der Produktliste in diesem Set",
    "additives": "Siehe in der Produktliste in diesem Set",
    "nutrition": [],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Rind",
    "arguments": [
      "nährstoffreich und schmackhaft",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4707177V.png"
    ],
    "related": [
      "bio-vega-getreidefrei-vegetarisch-380g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-405g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-820g-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-verschiedene-sorten-pate-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-bio-truthahn-aloe-vera-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-rind-spirulina-hund-nassfutter-yarrah"
    ]
  },
  {
    "slug": "84er-set-bio-filet-mit-rind-in-sauce-85g-katze-nassfutter-yarrah",
    "artNr": "4708122V",
    "name": "84er-Set Bio Filet mit Rind in Sauce 85g Katze Nassfutter Yarrah",
    "subtitle": "Schmackhaftes Nassfutter mit Bio Fleisch",
    "category": "katzen",
    "subcategory": "Nassfutter",
    "price": 121.8,
    "uvp": 121.8,
    "weight": "7140 g",
    "rating": 4.4,
    "reviewCount": 152,
    "shortDescription": "Pouch Beutel Bio Filets mit Rind in Soße",
    "description": "Vorrats-Set zum Sparen",
    "ingredients": "Siehe in der Produktliste in diesem Set",
    "additives": "Siehe in der Produktliste in diesem Set",
    "nutrition": [],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Rind",
    "arguments": [
      "Filets in Soße",
      "im praktischen Pouch Beutel",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4708122V.png"
    ],
    "related": [
      "bio-filet-mit-rind-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-huhn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-truthahn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-verschiedene-sorten-pate-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-lachs-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-huhn-truthahn-katze-nassfutter-yarrah"
    ]
  },
  {
    "slug": "84er-set-bio-filet-mit-huhn-in-sauce-85g-katze-nassfutter-yarrah",
    "artNr": "4708136V",
    "name": "84er-Set Bio Filet mit Huhn in Sauce 85g Katze Nassfutter Yarrah",
    "subtitle": "Schmackhaftes Nassfutter mit Bio Fleisch",
    "category": "katzen",
    "subcategory": "Nassfutter",
    "price": 121.8,
    "uvp": 121.8,
    "weight": "7140 g",
    "rating": 4.6000000000000005,
    "reviewCount": 166,
    "shortDescription": "Pouch Beutel Bio Filets mit Huhn in Soße",
    "description": "Vorrats-Set zum Sparen",
    "ingredients": "Siehe in der Produktliste in diesem Set",
    "additives": "Siehe in der Produktliste in diesem Set",
    "nutrition": [],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Huhn",
    "arguments": [
      "Filets in Soße",
      "im praktischen Pouch Beutel",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4708136V.png"
    ],
    "related": [
      "bio-filet-mit-rind-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-huhn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-truthahn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-verschiedene-sorten-pate-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-lachs-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-huhn-truthahn-katze-nassfutter-yarrah"
    ]
  },
  {
    "slug": "84er-set-bio-filet-mit-truthahn-in-sauce-85g-katze-nassfutter-yarrah",
    "artNr": "4708142V",
    "name": "84er-Set Bio Filet mit Truthahn in Sauce 85g Katze Nassfutter Yarrah",
    "subtitle": "Schmackhaftes Nassfutter mit Bio Fleisch",
    "category": "katzen",
    "subcategory": "Nassfutter",
    "price": 121.8,
    "uvp": 121.8,
    "weight": "7140 g",
    "rating": 4.6000000000000005,
    "reviewCount": 172,
    "shortDescription": "Pouch Beutel Bio Filets mit Truthahn in Soße",
    "description": "Vorrats-Set zum Sparen",
    "ingredients": "Siehe in der Produktliste in diesem Set",
    "additives": "Siehe in der Produktliste in diesem Set",
    "nutrition": [],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Truthahn",
    "arguments": [
      "Filets in Soße",
      "im praktischen Pouch Beutel",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4708142V.png"
    ],
    "related": [
      "bio-filet-mit-rind-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-huhn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-truthahn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-verschiedene-sorten-pate-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-lachs-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-huhn-truthahn-katze-nassfutter-yarrah"
    ]
  },
  {
    "slug": "21er-set-multi-pack-fur-hunde-verschiedene-sorten-bio-pate-6x150g-in-weihnachtli",
    "artNr": "4709206V21",
    "name": "21er-Set Multi-Pack für Hunde verschiedene Sorten Bio Pate 6x150g (in weihnachtlicher Verpackung) Hund Nassfutter Yarrah",
    "subtitle": "3 Sorten getreidefreies Patè",
    "category": "hunde",
    "subcategory": "Nassfutter",
    "price": 209.79,
    "uvp": 209.79,
    "weight": "18900 g",
    "rating": 4.800000000000001,
    "reviewCount": 236,
    "shortDescription": "Geeignet für Hunde aller Rassen und Altersgruppen, sowohl für Welpen als auch für ältere Hunde",
    "description": "Vorrats-Set zum Sparen",
    "ingredients": "Siehe in der Produktliste in diesem Set",
    "additives": "Siehe in der Produktliste in diesem Set",
    "nutrition": [],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Verschiedene",
    "arguments": [
      "nährstoffreich und schmackhaft",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4709206V21.png"
    ],
    "related": [
      "bio-vega-getreidefrei-vegetarisch-380g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-405g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-820g-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-verschiedene-sorten-pate-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-bio-truthahn-aloe-vera-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-rind-spirulina-hund-nassfutter-yarrah"
    ]
  },
  {
    "slug": "7er-set-multi-pack-fur-hunde-verschiedene-sorten-bio-pate-6x150g-in-weihnachtlic",
    "artNr": "4709206V7",
    "name": "7er-Set Multi-Pack für Hunde verschiedene Sorten Bio Pate 6x150g (in weihnachtlicher Verpackung) Hund Nassfutter Yarrah",
    "subtitle": "3 Sorten getreidefreies Patè",
    "category": "hunde",
    "subcategory": "Nassfutter",
    "price": 69.93,
    "uvp": 69.93,
    "weight": "6300 g",
    "rating": 4.800000000000001,
    "reviewCount": 236,
    "shortDescription": "Geeignet für Hunde aller Rassen und Altersgruppen, sowohl für Welpen als auch für ältere Hunde",
    "description": "Vorrats-Set zum Sparen",
    "ingredients": "Siehe in der Produktliste in diesem Set",
    "additives": "Siehe in der Produktliste in diesem Set",
    "nutrition": [],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Verschiedene",
    "arguments": [
      "nährstoffreich und schmackhaft",
      "perfekte Protein-Fett Balance",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4709206V7.png"
    ],
    "related": [
      "bio-vega-getreidefrei-vegetarisch-380g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-405g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-820g-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-verschiedene-sorten-pate-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-bio-truthahn-aloe-vera-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-rind-spirulina-hund-nassfutter-yarrah"
    ]
  },
  {
    "slug": "48er-set-bio-pate-mit-huhn-400g-hund-nassfutter-yarrah",
    "artNr": "4710209V",
    "name": "48er-Set Bio Pate mit Huhn 400g Hund Nassfutter Yarrah",
    "subtitle": "Getreidefreies Hühnerpatè",
    "category": "hunde",
    "subcategory": "Nassfutter",
    "price": 160.8,
    "uvp": 160.8,
    "weight": "19200 g",
    "rating": 4.9,
    "reviewCount": 239,
    "shortDescription": "Die biologischen Erbsen sind glutenfrei und liefern zusätzliche Ballaststoffe. Sie helfen auch dabei, den Blutzuckerspiegel niedrig zu halten.",
    "description": "Vorrats-Set zum Sparen",
    "ingredients": "Siehe in der Produktliste in diesem Set",
    "additives": "Siehe in der Produktliste in diesem Set",
    "nutrition": [],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Huhn",
    "arguments": [
      "nährstoffreich und schmackhaft",
      "Hoher Wasseranteil für gesunden Wasserhaushalt",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4710209V.png"
    ],
    "related": [
      "bio-vega-getreidefrei-vegetarisch-380g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-405g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-820g-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-verschiedene-sorten-pate-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-bio-truthahn-aloe-vera-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-rind-spirulina-hund-nassfutter-yarrah"
    ]
  },
  {
    "slug": "48er-set-bio-brockchen-mit-huhn-405g-hund-nassfutter-yarrah",
    "artNr": "4710256V",
    "name": "48er-Set Bio Bröckchen mit Huhn 405g Hund Nassfutter Yarrah",
    "subtitle": "Saftige Bröckchen in eigener Soße",
    "category": "hunde",
    "subcategory": "Nassfutter",
    "price": 160.8,
    "uvp": 160.8,
    "weight": "19440 g",
    "rating": 4.800000000000001,
    "reviewCount": 36,
    "shortDescription": "Diese Dose enthält Einzelfleisch-Protein und 35% Hühnchenfleisch.",
    "description": "Vorrats-Set zum Sparen",
    "ingredients": "Siehe in der Produktliste in diesem Set",
    "additives": "Siehe in der Produktliste in diesem Set",
    "nutrition": [],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Huhn",
    "arguments": [
      "nährstoffreich und schmackhaft",
      "Hoher Wasseranteil für gesunden Wasserhaushalt",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4710256V.png"
    ],
    "related": [
      "bio-vega-getreidefrei-vegetarisch-380g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-405g-hund-nassfutter-yarrah",
      "bio-brockchen-mit-huhn-und-rind-820g-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-verschiedene-sorten-pate-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-bio-truthahn-aloe-vera-hund-nassfutter-yarrah",
      "bio-multi-pack-fur-hunde-pate-rind-spirulina-hund-nassfutter-yarrah"
    ]
  },
  {
    "slug": "48er-set-bio-pate-huhn-400g-katze-nassfutter-yarrah",
    "artNr": "4710509V",
    "name": "48er-Set Bio Pate Huhn 400g Katze Nassfutter Yarrah",
    "subtitle": "getreidefreie Hühnchenpastete",
    "category": "katzen",
    "subcategory": "Nassfutter",
    "price": 162.72,
    "uvp": 162.72,
    "weight": "19200 g",
    "rating": 4.9,
    "reviewCount": 39,
    "shortDescription": "Die 400g-Dose enthält 23% Hühnchen.",
    "description": "Vorrats-Set zum Sparen",
    "ingredients": "Siehe in der Produktliste in diesem Set",
    "additives": "Siehe in der Produktliste in diesem Set",
    "nutrition": [],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Huhn",
    "arguments": [
      "Die biologischen Erbsen in der Yarrah-Pastete mit Huhn sind glutenfrei und liefern zusätzliche Ballaststoffe. Sie helfen auch dabei, den Blutzuckerspiegel niedrig zu halten",
      "Hoher Wasseranteil für gesunden Wasserhaushalt",
      "Bio Qualität seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4710509V.png"
    ],
    "related": [
      "bio-filet-mit-rind-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-huhn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-truthahn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-verschiedene-sorten-pate-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-lachs-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-huhn-truthahn-katze-nassfutter-yarrah"
    ]
  },
  {
    "slug": "48er-set-bio-pate-mit-fisch-400g-katze-nassfutter-yarrah",
    "artNr": "4710510V",
    "name": "48er-Set Bio Pate mit Fisch 400g Katze Nassfutter Yarrah",
    "subtitle": "getreidefreie Fischpastete",
    "category": "katzen",
    "subcategory": "Nassfutter",
    "price": 162.72,
    "uvp": 162.72,
    "weight": "19200 g",
    "rating": 4.4,
    "reviewCount": 40,
    "shortDescription": "Diese 400g-Dose enthält MSC-Hering. MSC-Hering ist reich an Omega-3- und Omega-6-Fettsäuren, hat einen entzündungshemmenden Effekt auf die Haut und auf das Fell und trägt zur Beweglichkeit der Gelenke bei.",
    "description": "Vorrats-Set zum Sparen",
    "ingredients": "Siehe in der Produktliste in diesem Set",
    "additives": "Siehe in der Produktliste in diesem Set",
    "nutrition": [],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Fisch",
    "arguments": [
      "nährstoffreich und schmackhaft",
      "Hoher Wasseranteil für gesunden Wasserhaushalt",
      "Bio Qualität seit 1992"
    ],
    "badges": [
      "bio",
      "getreidefrei"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4710510V.png"
    ],
    "related": [
      "bio-filet-mit-rind-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-huhn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-truthahn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-verschiedene-sorten-pate-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-lachs-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-huhn-truthahn-katze-nassfutter-yarrah"
    ]
  },
  {
    "slug": "48er-set-bio-brockchen-huhn-405g-katze-nassfutter-yarrah",
    "artNr": "4710521V",
    "name": "48er-Set Bio Bröckchen Huhn 405g Katze Nassfutter Yarrah",
    "subtitle": "Zarte Bröckchen in Soße",
    "category": "katzen",
    "subcategory": "Nassfutter",
    "price": 162.72,
    "uvp": 162.72,
    "weight": "19440 g",
    "rating": 4.9,
    "reviewCount": 51,
    "shortDescription": "Die 405g-Dose enthält 31% Hühnchen.",
    "description": "Vorrats-Set zum Sparen",
    "ingredients": "Siehe in der Produktliste in diesem Set",
    "additives": "Siehe in der Produktliste in diesem Set",
    "nutrition": [],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Huhn",
    "arguments": [
      "nährstoffreich und schmackhaft",
      "Hoher Wasseranteil für gesunden Wasserhaushalt",
      "Bio Qualität seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4710521V.png"
    ],
    "related": [
      "bio-filet-mit-rind-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-huhn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-truthahn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-verschiedene-sorten-pate-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-lachs-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-huhn-truthahn-katze-nassfutter-yarrah"
    ]
  },
  {
    "slug": "48er-set-bio-brockchen-huhn-und-truthahn-405g-katze-nassfutter-yarrah",
    "artNr": "4710547V",
    "name": "48er-Set Bio Bröckchen Huhn und Truthahn 405g Katze Nassfutter Yarrah",
    "subtitle": "Zarte Bröckchen in Soße",
    "category": "katzen",
    "subcategory": "Nassfutter",
    "price": 162.72,
    "uvp": 162.72,
    "weight": "19440 g",
    "rating": 4.5,
    "reviewCount": 77,
    "shortDescription": "Diese 405g-Dose enthält sowohl Hühnchen als auch Truthahn.",
    "description": "Vorrats-Set zum Sparen",
    "ingredients": "Siehe in der Produktliste in diesem Set",
    "additives": "Siehe in der Produktliste in diesem Set",
    "nutrition": [],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Truthahn",
    "arguments": [
      "Weiche Fleischbällchen",
      "Hoher Wasseranteil für gesunden Wasserhaushalt",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4710547V.png"
    ],
    "related": [
      "bio-filet-mit-rind-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-huhn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-truthahn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-verschiedene-sorten-pate-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-lachs-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-huhn-truthahn-katze-nassfutter-yarrah"
    ]
  },
  {
    "slug": "48er-set-bio-brockchen-huhn-und-rind-405g-katze-nassfutter-yarrah",
    "artNr": "4710548V",
    "name": "48er-Set Bio Bröckchen Huhn und Rind 405g Katze Nassfutter Yarrah",
    "subtitle": "Zarte Bröckchen in Soße",
    "category": "katzen",
    "subcategory": "Nassfutter",
    "price": 160.8,
    "uvp": 160.8,
    "weight": "19440 g",
    "rating": 4.6000000000000005,
    "reviewCount": 78,
    "shortDescription": "Diese 405g-Dose enthält sowohl Hühnchen als auch Rind",
    "description": "Vorrats-Set zum Sparen",
    "ingredients": "Siehe in der Produktliste in diesem Set",
    "additives": "Siehe in der Produktliste in diesem Set",
    "nutrition": [],
    "feedingGuide": "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Futtermengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen.",
    "storage": "Kühl und Trocken, nach dem Öffnen im Kühlschrank für 2 Tage.",
    "flavor": "Rind",
    "arguments": [
      "Weiche Fleischbällchen",
      "Hoher Wasseranteil für gesunden Wasserhaushalt",
      "Bio Futter seit 1992"
    ],
    "badges": [
      "bio"
    ],
    "swatch": "#9a4a3c",
    "images": [
      "/images/products/4710548V.png"
    ],
    "related": [
      "bio-filet-mit-rind-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-huhn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-filet-mit-truthahn-in-sauce-85g-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-verschiedene-sorten-pate-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-lachs-katze-nassfutter-yarrah",
      "bio-multi-pack-fur-katzen-pate-bio-huhn-truthahn-katze-nassfutter-yarrah"
    ]
  }
];

export const getProductBySlug = (slug: string): Product | undefined =>
  products.find((p) => p.slug === slug);

export const getProductsByCategory = (cat: Category): Product[] =>
  products.filter((p) => p.category === cat);

export const getRelatedProducts = (p: Product): Product[] =>
  p.related
    .map((slug) => getProductBySlug(slug))
    .filter((x): x is Product => Boolean(x));

export const getFeaturedProducts = (count = 4): Product[] =>
  [...products]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, count);
