import React from "react";

const BlogCard = ({ image, title, desc, author, date }) => {
  return (
    <div className="w-[45%] group cursor-pointer">
      
      {/* Image Wrapper */}
      <div className="relative h-[420px] rounded-3xl overflow-hidden">
        
        {/* Image */}
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover 
                     transition-transform duration-700 ease-out 
                     group-hover:scale-110"
        />

        {/* Overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-t 
                     from-black/70 via-black/20 to-transparent 
                     opacity-0 transition-opacity duration-500
                     group-hover:opacity-100"
        />

        {/* Text on Image */}
        <div className="absolute bottom-6 left-6 right-6 text-white">
          <h2 className="text-2xl font-bold leading-tight">
            {title}
          </h2>
          <p className="text-sm opacity-80 mt-1">
            {desc}
          </p>
        </div>
      </div>

      {/* Bottom Blog Content */}
      <div className="mt-5">
        <p className="text-sm text-white">
          {date} · By {author}
        </p>

        <h3 className="text-xl font-semibold mt-2 leading-snug">
          {title}
        </h3>

        <p className="text-white mt-2 text-sm leading-relaxed">
          {desc}
        </p>

        <span className="inline-block mt-3 text-sm font-medium text-white  border-black">
          Read more
        </span>
      </div>
    </div>
  );
};

const Blog = () => {
  return (
    <div className="w-full bg-black py-40">
      
      {/* Divider */}
      <div className="w-[96%] mx-auto h-[2px] bg-black mb-20" />

      {/* Blog Grid */}
      <div className="w-full flex justify-around flex-wrap gap-y-24 px-10">

        <BlogCard
          image="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
          title="Designing Digital Experiences"
          desc="How modern interfaces balance beauty and usability."
          author="Avinash"
          date="Jan 2026"
        />

        <BlogCard
          image="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
          title="Inside Creative Teams"
          desc="Collaboration, creativity, and building better products."
          author="Avinash"
          date="Jan 2026"
        />

        <BlogCard
          image="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
          title="Future of Web Development"
          desc="Why performance and motion design matter."
          author="Avinash"
          date="Jan 2026"
        />

      </div>
    </div>
  );
};

export default Blog;
