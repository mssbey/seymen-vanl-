export type Certificate = {
  id: number;
  title: string;
  institution: string;
  year?: string;
  image: string;
};

/**
 * Default certificate dataset.
 * NOTE: When the admin panel ships, replace this with `GET /api/certificates`.
 * The API route at `src/app/api/certificates/route.ts` already returns this list.
 */
export const certificates: Certificate[] = [
  {
    id: 1,
    title: "Dil ve Konuşma Terapisi Sertifikası",
    institution: "Mesleki Eğitim Programı",
    year: "2024",
    image: "/WhatsApp Image 2026-04-17 at 21.08.39.jpeg",
  },
  {
    id: 2,
    title: "Artikülasyon Bozuklukları Eğitimi",
    institution: "Uzmanlık Sertifika Programı",
    year: "2024",
    image: "/WhatsApp Image 2026-04-17 at 21.08.49.jpeg",
  },
  {
    id: 3,
    title: "Kekemelik Terapi Yaklaşımları",
    institution: "Sürekli Eğitim Sertifikası",
    year: "2023",
    image: "/WhatsApp Image 2026-04-17 at 21.08.57.jpeg",
  },
  {
    id: 4,
    title: "Çocuklarda Dil Gelişimi",
    institution: "Mesleki Gelişim Programı",
    year: "2023",
    image: "/WhatsApp Image 2026-04-17 at 21.09.17.jpeg",
  },
  {
    id: 5,
    title: "Otizm Spektrumunda İletişim",
    institution: "İleri Düzey Eğitim",
    year: "2023",
    image: "/WhatsApp Image 2026-04-17 at 21.09.28.jpeg",
  },
  {
    id: 6,
    title: "Afazi Rehabilitasyonu",
    institution: "Klinik Eğitim Programı",
    year: "2022",
    image: "/WhatsApp Image 2026-04-17 at 21.09.37.jpeg",
  },
  {
    id: 7,
    title: "Disfaji (Yutma) Terapisi",
    institution: "Uygulamalı Eğitim",
    year: "2022",
    image: "/WhatsApp Image 2026-04-17 at 21.09.50.jpeg",
  },
  {
    id: 8,
    title: "Mesleki Eğitim Sertifikası",
    institution: "Eğitim Programı",
    image: "/55.jpeg",
  },
  {
    id: 9,
    title: "Mesleki Eğitim Belgesi",
    institution: "Eğitim Programı",
    image: "/34.jpeg",
  },
];
