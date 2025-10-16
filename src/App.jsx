import React from 'react'
import Cards from './Components/Cards'

const App = () => {

  const cardData = [{
    imgSrc: "https://cdn.pixabay.com/photo/2021/12/14/22/29/meta-6871457_640.png",
    companyName: "Meta",
    postedTime: "5 days ago",
    jobTitle: "Junior UI/UX Designer",
    jobType: "Remote",
    jobType2: "Contract",
    hourlyRate: "$130/h",
    location: "New York, USA"
  },

  {
    imgSrc: "https://public.bnbstatic.com/static/content/square/images/a10352d98890488885654ce07c307401.jpg",
    companyName: "Nvidia",
    postedTime: "2 days ago",
    jobTitle: "Senior Software Engineer",
    jobType: "Onsite",
    jobType2: "Full-time",
    hourlyRate: "$150/h",
    location: "San Francisco, USA"
  },

  {
    imgSrc: "https://thumbs.dreamstime.com/b/amazon-logo-editorial-illustrative-white-background-eps-download-vector-jpeg-banner-ai-amazon-logo-editorial-illustrative-208329107.jpg",
    companyName: "Amazon",
    postedTime: "1 day ago",
    jobTitle: "Data Scientist",
    jobType: "Hybrid",
    jobType2: "Part-time",
    hourlyRate: "$140/h",
    location: "Seattle, USA"
  },

  {
    imgSrc: "https://substackcdn.com/image/fetch/$s_!G1lk!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8ed3d547-94ff-48e1-9f20-8c14a7030a02_2000x2000.jpeg",
    companyName: "Apple",
    postedTime: "3 days ago",
    jobTitle: "Product Manager",
    jobType: "Remote",
    jobType2: "Contract",
    hourlyRate: "$160/h",
    location: "Cupertino, USA"
  },

  {
    imgSrc: "https://1000logos.net/wp-content/uploads/2016/11/New-Google-Logo.jpg",
    companyName: "Google",
    postedTime: "4 days ago",
    jobTitle: "Frontend Developer",
    jobType: "Onsite",
    jobType2: "Full Time",
    hourlyRate: "$145/h",
    location: "Mountain View, USA"
  },

  {
    imgSrc: "https://logosandtypes.com/wp-content/uploads/2020/11/Shopify.png",
    companyName: "Shopify",
    postedTime: "6 days ago",
    jobTitle: "Backend Developer",
    jobType: "Hybrid",
    jobType2: "Part-time",
    hourlyRate: "$135/h",
    location: "Ottawa, Canada"
  }]

  return (
    <div className="cards-wrapper">
      {cardData.map((card, index) => {
        console.log("Rendering:", card.companyName);
        return (
          <Cards
            key={index}
            imgSrc={card.imgSrc}
            companyName={card.companyName}
            postedTime={card.postedTime}
            jobTitle={card.jobTitle}
            jobType={card.jobType}
            jobType2={card.jobType2}
            hourlyRate={card.hourlyRate}
            location={card.location}
          />
        )
      })}
    </div>
  )
}

export default App