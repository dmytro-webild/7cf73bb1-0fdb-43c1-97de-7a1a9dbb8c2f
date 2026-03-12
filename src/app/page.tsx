"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroLogoBillboardSplit from '@/components/sections/hero/HeroLogoBillboardSplit';
import SplitAbout from '@/components/sections/about/SplitAbout';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import FeatureCardNineteen from '@/components/sections/feature/FeatureCardNineteen';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import { Calendar, Utensils, Lightbulb, Wine, Heart } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="mediumSmall"
      sizing="largeSmall"
      background="circleGradient"
      cardStyle="soft-shadow"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="SOSORU"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "About", id: "about" },
            { name: "Menu", id: "dishes" },
            { name: "Reserve", id: "reserve" },
            { name: "Contact", id: "footer" }
          ]}
          button={{
            text: "Call Now",            href: "tel:+919045052075"
          }}
          buttonClassName="bg-foreground text-secondary-cta hover:bg-accent transition-colors"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroLogoBillboardSplit
          logoText="SOSORU"
          description="Dehradun's Premium Pan-Asian Dining Experience. Authentic Asian flavors, handcrafted cocktails, and an unforgettable ambience that celebrates culinary excellence and warm hospitality."
          background={{ variant: "plain" }}
          buttons={[
            { text: "Reserve a Table", href: "#reserve" },
            { text: "Call Now", href: "tel:+919045052075" }
          ]}
          buttonAnimation="slide-up"
          layoutOrder="default"
          imageSrc="http://img.b2bpic.net/free-photo/sushi-rolls-with-salmon-served-with-soy-sauce-ginger-wasabi_140725-8822.jpg"
          imageAlt="Premium sushi bar with elegant ambience"
          frameStyle="card"
          mediaAnimation="opacity"
          containerClassName="bg-background"
          buttonClassName="w-full md:w-auto"
        />
      </div>

      <div id="about" data-section="about">
        <SplitAbout
          title="Where Asian Flavors Meet Elegant Dining"
          description="SOSORU brings together the finest Pan-Asian cuisine with a commitment to premium ingredients, authentic techniques, and exceptional hospitality. From hand-rolled sushi to steaming ramen bowls, each dish tells a story of culinary mastery and cultural respect."
          tag="About SOSORU"
          tagAnimation="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={false}
          bulletPoints={[
            {
              title: "Authentic Pan-Asian Cuisine",              description: "From Japanese sushi and ramen to Thai and Vietnamese favorites, expertly prepared with premium ingredients",              icon: Utensils
            },
            {
              title: "Premium Ambience",              description: "Modern minimalist design with warm lighting creates an intimate, sophisticated dining experience",              icon: Lightbulb
            },
            {
              title: "Handcrafted Cocktails",              description: "Expert mixologists craft innovative Asian-inspired beverages to complement your meal",              icon: Wine
            },
            {
              title: "Thoughtful Hospitality",              description: "Every guest receives personalized attention and genuine warmth from our dedicated team",              icon: Heart
            }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/empty-dining-table-restaurant_53876-64723.jpg?_wi=1"
          imageAlt="Elegant restaurant interior with warm ambience"
          imagePosition="right"
          buttons={[
            { text: "View Full Menu", href: "#dishes" }
          ]}
          mediaAnimation="slide-up"
        />
      </div>

      <div id="dishes" data-section="dishes">
        <ProductCardOne
          title="Signature Dishes"
          description="Discover our most beloved creations, crafted with premium ingredients and authentic techniques"
          tag="Menu Highlights"
          tagAnimation="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={false}
          products={[
            {
              id: "1",              name: "Artisan Sushi Rolls",              price: "₹450–₹650",              imageSrc: "http://img.b2bpic.net/free-photo/salmon-sushi-roll_74190-2675.jpg",              imageAlt: "Premium sushi rolls artfully arranged"
            },
            {
              id: "2",              name: "Authentic Ramen",              price: "₹380–₹520",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-delicious-asian-food_23-2149091585.jpg",              imageAlt: "Steaming ramen bowl with traditional toppings"
            },
            {
              id: "3",              name: "Steamed Dumplings & Bao",              price: "₹320–₹480",              imageSrc: "http://img.b2bpic.net/free-photo/gyoza-white-dish_1150-22660.jpg",              imageAlt: "Assorted dumplings and bao buns"
            },
            {
              id: "4",              name: "Premium Bento Box",              price: "₹550–₹750",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-food-preservation-method_23-2149185654.jpg",              imageAlt: "Traditional Japanese bento box arrangement"
            },
            {
              id: "5",              name: "Mochi Ice Cream",              price: "₹150–₹250",              imageSrc: "http://img.b2bpic.net/free-photo/charcoal-potato-ball_1339-8305.jpg",              imageAlt: "Colorful mochi ice cream dessert"
            },
            {
              id: "6",              name: "Craft Cocktails",              price: "₹250–₹450",              imageSrc: "http://img.b2bpic.net/free-photo/high-angle-tasty-granita-dessert-with-plants_23-2149395574.jpg",              imageAlt: "Artisan craft cocktail with premium spirits"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          buttons={[
            { text: "View Full Menu", href: "https://www.example.com/menu" }
          ]}
          buttonAnimation="blur-reveal"
        />
      </div>

      <div id="why-sosoru" data-section="why-sosoru">
        <FeatureCardNineteen
          title="Why Customers Love SOSORU"
          description="Experience dining perfection through our commitment to quality, ambience, and hospitality"
          tag="Our Strengths"
          tagAnimation="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={false}
          features={[
            {
              id: 1,
              tag: "Excellence",              title: "Premium Ambience",              subtitle: "Sophisticated atmosphere for every occasion",              description: "Our elegant interior design combines modern minimalism with warm, inviting lighting. Whether dining with loved ones or hosting a special celebration, SOSORU provides the perfect backdrop for unforgettable moments.",              imageSrc: "http://img.b2bpic.net/free-photo/empty-dining-table-restaurant_53876-64723.jpg?_wi=2",              imageAlt: "Premium restaurant interior ambience"
            },
            {
              id: 2,
              tag: "Authenticity",              title: "Authentic Cuisine",              subtitle: "Flavors that honor tradition",              description: "Every dish is prepared with respect for authentic culinary techniques and premium ingredients sourced for quality. Our chefs bring years of expertise in Pan-Asian cooking traditions.",              imageSrc: "http://img.b2bpic.net/free-photo/chef-preparing-recipe_23-2148145553.jpg",              imageAlt: "Open kitchen with professional chefs"
            },
            {
              id: 3,
              tag: "Hospitality",              title: "Thoughtful Service",              subtitle: "Personalized dining experience",              description: "Our team treats every guest with genuine warmth and attention to detail. From reservation to dessert, we ensure your dining experience exceeds expectations and creates lasting memories.",              imageSrc: "http://img.b2bpic.net/free-photo/confident-young-indian-man-black-shirt-standing-cafe_627829-5462.jpg",              imageAlt: "Craft cocktail bar with premium service"
            }
          ]}
          buttons={[
            { text: "Reserve Now", href: "#reserve" }
          ]}
          buttonAnimation="blur-reveal"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardSixteen
          title="What Our Guests Say"
          description="Authentic reviews from customers who've experienced SOSORU's exceptional dining"
          tag="Guest Reviews"
          tagAnimation="blur-reveal"
          testimonials={[
            {
              id: "1",              name: "Priya Sharma",              role: "Food Enthusiast",              company: "Dehradun",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/side-view-happy-woman-with-crossed-arms_231208-5818.jpg",              imageAlt: "Priya Sharma testimonial"
            },
            {
              id: "2",              name: "Rajesh Kumar",              role: "Event Organizer",              company: "Dehradun Events",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-woman-looking-camera_23-2148304959.jpg",              imageAlt: "Rajesh Kumar testimonial"
            },
            {
              id: "3",              name: "Anjali Verma",              role: "Restaurant Critic",              company: "Food Magazine",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/positive-confident-businessman-posing-outside_74855-1183.jpg",              imageAlt: "Anjali Verma testimonial"
            },
            {
              id: "4",              name: "Vikram Singh",              role: "Travel Blogger",              company: "Adventure Dehradun",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-fashionable-well-dressed-man-with-beard-posing-outdoors_1328-3268.jpg",              imageAlt: "Vikram Singh testimonial"
            }
          ]}
          kpiItems={[
            { value: "4.8★", label: "Average Rating from 1,200+ Reviews" },
            { value: "95%", label: "Guest Recommendation Rate" },
            { value: "5+", label: "Years of Excellence" }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          carouselMode="buttons"
        />
      </div>

      <div id="reserve" data-section="reserve">
        <ContactCTA
          tag="Reserve Your Table"
          tagIcon={Calendar}
          tagAnimation="blur-reveal"
          title="Book Your Dining Experience at SOSORU"
          description="Reserve your table now and experience premium Pan-Asian cuisine in our elegant setting. For immediate reservations, call us directly."
          buttons={[
            { text: "Call +91 90450 52075", href: "tel:+919045052075" },
            { text: "Reserve Online", href: "https://www.example.com/reserve" }
          ]}
          buttonAnimation="blur-reveal"
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="SOSORU"
          leftLink={{
            text: "Privacy Policy",            href: "#"
          }}
          rightLink={{
            text: "Terms of Service",            href: "#"
          }}
        />
      </div>
    </ThemeProvider>
  );
}