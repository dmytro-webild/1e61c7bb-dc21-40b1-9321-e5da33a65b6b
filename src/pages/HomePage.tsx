import HeroArchWordmark from "@/components/sections/hero/HeroArchWordmark";
import GalleryArchTrack from "@/components/sections/gallery/GalleryArchTrack";
import PricingPastelPlans from "@/components/sections/pricing/PricingPastelPlans";
import FaqBlurAccordion from "@/components/sections/faq/FaqBlurAccordion";
import AboutBlurStatementVideo from "@/components/sections/about/AboutBlurStatementVideo";
import ContactArchWindow from "@/components/sections/contact/ContactArchWindow";
import LoaderArchRise from "@/components/loaders/LoaderArchRise";

export default function HomePage() {
  return (
    <>
      <LoaderArchRise
        label="رونق، ليبيا"
      />

      <div id="hero" data-webild-section="HeroArchWordmark" data-webild-section-id="HeroArchWordmark-1" data-section="hero" data-scene>
        <HeroArchWordmark
          title="ستايلك يبدأ من هنا"
          rotatingWords={[
            "brands",
            "websites",
            "campaigns"
          ]}
          rotateIn="middle"
          primaryButton={{
            text: "استعرض المجموعة",
            href: "#gallery"
          }}
          secondaryButton={{
            text: "تواصل عبر واتساب",
            href: "https://wa.me/218XXXXXXXXX"
          }}
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/empty-shopping-store-with-casual-formal-wear-design-retail-shop-with-fashionable-clothes-hangers-racks-modern-boutique-clothing-center-fashion-merchandise-sale_482257-63117.jpg",
              imageAlt: "empty clothing store interior"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/female-colorful-clothing-set-racks-clothing-store-brand-new-modern-boutique_627829-6422.jpg",
              imageAlt: "clothing rack in boutique"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/clothes-store-with-rack-clothes_23-2148929529.jpg",
              imageAlt: "rack of clothes in shop"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/clothing-store-with-blurred-efecto_23-2148164701.jpg",
              imageAlt: "blurred clothing store interior"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/studio-with-props-photography_23-2148885669.jpg?_wi=1",
              imageAlt: "Studio with props for photography"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/studio-with-props-fashion-shoting_23-2148885689.jpg",
              imageAlt: "Studio with props for fashion shoting"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/light-brown-beige-pants-indoors-still-life_23-2150756308.jpg",
              imageAlt: "Light brown beige pants indoors still life"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/fast-fashion-vs-slow-sustainable-fashion_23-2149133993.jpg",
              imageAlt: "Fast fashion vs slow-sustainable fashion"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/studio-with-props-photography_23-2148885670.jpg",
              imageAlt: "Studio with props for photography"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/artist-props-photography_23-2148885623.jpg",
              imageAlt: "Artist props for photography"
            }
          ]}
          introDelay={1.5}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryArchTrack" data-webild-section-id="GalleryArchTrack-1" data-section="gallery" data-scene data-gallery>
        <GalleryArchTrack
          title="تشكيلة رونق"
          label="وصل حديثاً"
          items={[
            {
              title: "قميص كلاسيكي (نموذج)",
              date: "150د.ل",
              imageSrc: "https://img.b2bpic.net/free-photo/casual-white-blouse-women-rsquo-s-fashion_53876-101511.jpg",
              imageAlt: "Casual white blouse women&rsquo;s fashion",
              href: "#contact-arch-window"
            },
            {
              title: "فستان صيفي (نموذج)",
              date: "280د.ل",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-beautiful-young-asian-woman-happy-smile-beach-sea-ocean_74190-7986.jpg",
              imageAlt: "Portrait beautiful young asian woman happy and smile on the beach sea and ocean",
              href: "#contact-arch-window"
            },
            {
              title: "بناطيل عصرية (نموذج)",
              date: "190د.ل",
              imageSrc: "https://img.b2bpic.net/free-photo/light-brown-beige-pants-hanger_52683-135673.jpg",
              imageAlt: "Light brown beige pants on hanger",
              href: "#contact-arch-window"
            },
            {
              title: "قميص قطني (نموذج)",
              date: "120د.ل",
              imageSrc: "https://img.b2bpic.net/free-photo/thoughtful-man-looking-away-holding-hands-hips_1262-18734.jpg",
              imageAlt: "Thoughtful man looking away and holding hands on hips",
              href: "#contact-arch-window"
            },
            {
              title: "تنورة أنيقة (نموذج)",
              date: "210د.ل",
              imageSrc: "https://img.b2bpic.net/free-photo/fulllenght-portrait-adorable-lovely-woman-with-blond-hair-wearing-black-blouse-silver-skirt-posing-studio-isolated-grey-background_291650-1799.jpg",
              imageAlt: "Fulllenght portrait of adorable lovely woman with blond hair wearing black blouse and silver skirt posing at studio over isolated grey background",
              href: "#contact-arch-window"
            },
            {
              title: "جينز عملي (نموذج)",
              date: "240د.ل",
              imageSrc: "https://img.b2bpic.net/free-photo/set-clothes-accessories-white-background-top-view-flat-lay_501050-503.jpg",
              imageAlt: "Set of clothes and accessories on white background Top view flat lay",
              href: "#contact-arch-window"
            },
            {
              title: "سترة شتوية (نموذج)",
              date: "450د.ل",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-background-adult-bag-beauty_1303-730.jpg",
              imageAlt: "beautiful background adult bag beauty",
              href: "#contact-arch-window"
            }
          ]}
        />
      </div>

      <div id="pricing-pastel-plans" data-webild-section="PricingPastelPlans" data-webild-section-id="PricingPastelPlans-1" data-section="pricing-pastel-plans">
        <PricingPastelPlans
          title="فئات التشكيلة في رونق"
          description="استعرض فئات الملابس في رونق بوضوح، وتعرّف على خيارات التنسيق قبل إرسال طلبك مباشرة عبر واتساب."
          items={[
            {
              title: "قطع أساسية",
              price: "حسب القطعة",
              period: "سعر نموذجي",
              description: "قمصان وبناطيل يومية بألوان هادئة وقصّات مريحة تناسب الإطلالات اليومية.",
              features: [
                "قمصان وبلوزات بتصاميم عصرية وبسيطة",
                "بناطيل مريحة بألوان محايدة وسهلة التنسيق",
                "خيارات مقاسات وألوان متعددة لكل قطعة",
                "طلب مباشر عبر واتساب بالمقاس واللون"
              ],
              cta: {
                text: "تصفح التشكيلة",
                href: "#gallery"
              },
              badge: "نموذج"
            },
            {
              title: "إطلالة كاملة",
              price: "عند الطلب",
              period: "تأكيد عبر واتساب",
              description: "تنسيق متكامل يجمع القطع الأساسية مع الإضافات لإطلالة متوازنة وجاهزة.",
              features: [
                "اختيار قطعة علوية وسفلية متناسقة اللون",
                "ملاءمة المقاسات بالاستعانة بدليل المقاسات",
                "إرسال تفاصيل الإطلالة كاملة برسالة واحدة"
              ],
              cta: {
                text: "اطلب عبر واتساب",
                href: "#contact-arch-window"
              },
              recommended: true,
              badge: "الأكثر طلباً"
            },
            {
              title: "أزياء مناسبات",
              price: "سعر نموذجي",
              period: "نموذج للقطعة",
              description: "فساتين وبدل أنيقة بتفاصيل راقية وقصّات نظيفة تناسب الأمسيات والمناسبات.",
              features: [
                "فساتين ومعاطف بقصّات أنيقة ومحتشمة",
                "خامات وألوان حيادية تبرز بساطة التصميم",
                "تأكيد المقاس واللون المتاح قبل الطلب"
              ],
              cta: {
                text: "تصفح التشكيلة",
                href: "#gallery"
              },
              badge: "نموذج"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqBlurAccordion" data-webild-section-id="FaqBlurAccordion-1" data-section="faq">
        <FaqBlurAccordion
          title="كيف تختار مقاسك؟"
          description="إرشادات بسيطة لضمان ملاءمة القطعة قبل تأكيد طلبك."
          items={[
            {
              title: "كيف أقيس مقاس القميص؟",
              description: "قس محيط الصدر وطول الذراع وطابقهما مع جدول المقاسات الموضح لكل قطعة."
            },
            {
              title: "هل المقاسات متطابقة دائماً؟",
              description: "قد تختلف المقاسات قليلاً حسب قصة القطعة، لذا ننصح بمراجعة وصف المنتج قبل الطلب."
            },
            {
              title: "ماذا لو لم يناسبني المقاس؟",
              description: "تواصل معنا عبر واتساب لمعرفة شروط الاستبدال المتاحة."
            },
            {
              title: "كيف أختار مقاس البنطال المناسب؟",
              description: "قس محيط الخصر وطول الساق الداخلي بدقة، ثم قارن القياسات بالتفاصيل الموضحة في وصف البنطال."
            },
            {
              title: "كيف أقيس مقاس الفستان قبل الطلب؟",
              description: "خذ قياس محيط الصدر والخصر والأرداف بالوقوف بشكل معتدل، وقارن القياسات بالتفاصيل المذكورة لكل فستان."
            },
            {
              title: "هل أستطيع الاستشارة عن المقاس قبل الطلب؟",
              description: "نعم، أرسل اسم القطعة واللون والمقاس الذي تفضله عبر واتساب لنساعدك في التأكد من ملاءمة القصة."
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutBlurStatementVideo" data-webild-section-id="AboutBlurStatementVideo-1" data-section="about">
        <AboutBlurStatementVideo
          title="رونق® أناقة يومية لذوق ليبي معاصر؛ ملابس عصرية تجمع بين البساطة والذوق الرفيع."
          imageSrc="https://img.b2bpic.net/free-photo/studio-with-props-photography_23-2148885669.jpg?_wi=2"
          imageAlt="Studio with props for photography"
          curveText="قطع عملية ومريحة تناسب مختلف أوقاتك"
          curveLabel="عن رونق"
          playLabel="تشغيل الفيديو"
          pauseLabel="إيقاف الفيديو"
        />
      </div>

      <div id="contact-arch-window" data-webild-section="ContactArchWindow" data-webild-section-id="ContactArchWindow-1" data-section="contact-arch-window">
        <ContactArchWindow
          title="تواصل مع رونق للطلب والاستفسار"
          description="للطلب أو الاستفسار عن المقاسات والألوان المتوفرة، راسلنا مباشرة عبر واتساب."
          projectTypes={[
            "طلب قطعة جديدة",
            "استفسار عن مقاس",
            "استفسار عن لون",
            "سؤال عام"
          ]}
          submitText="إرسال الرسالة"
          successTitle="تم استلام رسالتك بنجاح"
          successDescription="شكراً لتواصلك مع رونق، سنراجع تفاصيل طلبك ونرد عليك في أقرب وقت."
          sendingText="جارٍ الإرسال..."
          errorText="لم يتم الإرسال، يرجى المحاولة مجدداً"
          fields={{
            name: "الاسم الكامل",
            email: "البريد الإلكتروني",
            projectType: "نوع الطلب",
            message: "تفاصيل القطعة والمقاس واللون"
          }}
        />
      </div>
    </>
  );
}
