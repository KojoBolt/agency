import SectionTitle from "@/components/section-title";
import { motion } from "framer-motion";

export default function OurTestimonials() {
    const testimonials = [
        { quote: "Working with this team was one of the best decisions we made for our business. They built our website exactly how we envisioned it and even improved on ideas we had. The whole process was smooth from start to finish.", name: "Daniel Mensah", role: "Business Owner", image: "images/1.jpg", },
        { quote: "We needed a mobile app for our startup and they delivered beyond our expectations. The app runs smoothly and our customers love the user experience", name: "Sarah Thompson", role: "Startup Founder", image: "/images/2.jpg", },
        { quote: "Their attention to detail and professionalism really stood out. They redesigned our company website and now it looks modern, loads faster, and converts better.", name: "Ethan Roberts", role: "Marketing Manager", image: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&auto=format&fit=crop&q=60", },
        { quote: "The branding they created for our business gave us a whole new identity. We've received so many compliments from clients since the launch.", name: "Isabella Kim", role: "CEO", image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&auto=format&fit=crop&q=60", },
        { quote: "From planning to deployment, everything was handled professionally. I’d definitely recommend them to anyone looking to build a reliable web platform.", name: "Liam Johnson", role: "Product Manager", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&h=100&auto=format&fit=crop", },
        { quote: "Brilliantly structured components with clean, modern styling. Makes development a joy!", name: "Ava Patel", role: "Product Manager", image: "https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/userImage/userImage1.png", },
    ];

    return (
        <section className="flex flex-col items-center" id="testimonials">
            <SectionTitle title="Our testimonials" description="What our clients say about working with us." />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-18 max-w-6xl mx-auto">
                {testimonials.map((testimonial, index) => (
                    <motion.div key={testimonial.name} className="group border border-slate-800 p-6 rounded-xl"
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: `${index * 0.15}`, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                    >
                        <p className="text-slate-100 text-base">{testimonial.quote}</p>
                        <div className="flex items-center gap-3 mt-8 group-hover:-translate-y-1 duration-300">
                            <img className="size-10 rounded-full" src={testimonial.image} alt="user image" />
                            <div>
                                <h2 className="text-gray-200 font-medium">
                                    {testimonial.name}
                                </h2>
                                <p className="text-indigo-500">{testimonial.role}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}