import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { jsPDF } from "jspdf";
import { useEffect } from "react";
import merkuronCertificate from "@/assets/merkuron-certificate.jpg";

const Index = () => {
  useEffect(() => {
    // Add structured data for SEO
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "DigitalDocument",
      "name": "Merkuron Sertifikat Sootvetstviya RA 1602",
      "description": "Rasmiy sertifikat sootvetstviya Merkuron mahsuloti uchun. Federal Sistema Kachestva tomonidan GOST R ISO 9001-2015 standartiga muvofiq berilgan.",
      "datePublished": "2024-08-15",
      "dateModified": "2024-08-15",
      "inLanguage": "ru-RU",
      "about": {
        "@type": "Product",
        "name": "Merkuron RA 1602",
        "description": "Poliinnosti produktsii Merkuron RA 1602 - Chimprodukcii zavodi tomonidan ishlab chiqarilgan",
        "brand": {
          "@type": "Brand",
          "name": "Merkuron"
        },
        "manufacturer": {
          "@type": "Organization",
          "name": "Chimprodukcii"
        }
      },
      "publisher": {
        "@type": "Organization",
        "name": "Federal Sistema Kachestva",
        "url": "http://www.merkuron.com"
      },
      "image": merkuronCertificate,
      "license": "Certificate of Conformity"
    });
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const handleDownload = async () => {
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const img = new Image();
    img.src = merkuronCertificate;
    
    img.onload = () => {
      const imgWidth = 210; // A4 width in mm
      const imgHeight = (img.height * imgWidth) / img.width;
      
      pdf.addImage(merkuronCertificate, 'JPEG', 0, 0, imgWidth, imgHeight);
      pdf.save('merkuron-sertifikat-ra1602.pdf');
    };
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-background flex items-center justify-center p-4 md:p-8">
      <article className="max-w-5xl w-full">
        <div className="text-center mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-3 tracking-tight">
            Merkuron
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground">
            Sertifikat Sootvetstviya RA 1602
          </p>
        </div>

        <section 
          className="bg-card rounded-2xl shadow-[var(--shadow-elevated)] p-4 md:p-8 mb-8 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-150"
          itemScope 
          itemType="https://schema.org/ImageObject"
        >
          <div className="relative group">
            <img
              src={merkuronCertificate}
              alt="Merkuron RA 1602 Sertifikat Sootvetstviya - Federal Sistema Kachestvi tomonidan berilgan GOST R ISO 9001-2015 standartiga muvofiq rasmiy sifat sertifikati. Chimprodukcii zavodi mahsuloti poliinnosti produktsii."
              itemProp="contentUrl"
              className="w-full max-w-2xl mx-auto h-auto rounded-lg shadow-[var(--shadow-soft)] transition-transform duration-300 group-hover:scale-[1.01]"
              loading="eager"
            />
            <meta itemProp="name" content="Merkuron RA 1602 Sertifikat Sootvetstviya" />
            <meta itemProp="description" content="GOST R ISO 9001-2015 sertifikati - Federal Sistema Kachestva" />
          </div>
        </section>

        <div className="text-center animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
          <Button
            onClick={handleDownload}
            size="lg"
            className="px-8 py-6 text-lg font-semibold shadow-[var(--shadow-elevated)] hover:shadow-[var(--shadow-soft)] transition-all duration-300 hover:scale-105 bg-primary hover:bg-primary/90"
          >
            <Download className="mr-2 h-5 w-5" />
            Yuklab olish
          </Button>
          <p className="mt-4 text-sm text-muted-foreground">
            PDF formatda yuklab oling
          </p>
        </div>

        <footer className="mt-12 text-center text-sm text-muted-foreground animate-in fade-in duration-700 delay-500">
          <p className="mb-2">
            <strong>Merkuron RA 1602</strong> - Federal Sistema Kachestva tomonidan tasdiqlangan
          </p>
          <p>
            GOST R ISO 9001-2015 
          </p>
        </footer>
      </article>
    </main>
  );
};

export default Index;
