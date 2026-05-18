import React from "react";
import Card from "./components/Card";

const App = () => {
  const jobs = [
  {
    company: "Meta",
    logo: "https://cdn.simpleicons.org/meta",
    days: "2 days ago",
    jobTitle: "Senior UI/UX Designer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$120/hr",
    location: "Karachi, Pakistan"
  },
  {
    company: "Amazon",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrt7ExrghNHI7Rj55hGhIE_sdOVSYWv9ueYQ&s",
    days: "5 days ago",
    jobTitle: "Frontend Developer",
    tag1: "Remote",
    tag2: "Mid Level",
    pay: "$95/hr",
    location: "Lahore, Pakistan"
  },
  {
    company: "Google",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMPQmasbFx_ipNCaPQqmK8DnsbgZnQP8WI8Q&s",
    days: "1 day ago",
    jobTitle: "React Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$70/hr",
    location: "Islamabad, Pakistan"
  },
  {
    company: "Netflix",
    logo: "https://static.vecteezy.com/system/resources/previews/020/336/373/non_2x/netflix-logo-netflix-icon-free-free-vector.jpg",
    days: "3 days ago",
    jobTitle: "Product Designer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$140/hr",
    location: "Dubai, UAE"
  },
  {
    company: "Microsoft",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRG20zHjiZTp54nUhQC_A_RPkRGylGz65LhA&s",
    days: "7 days ago",
    jobTitle: "JavaScript Engineer",
    tag1: "Remote",
    tag2: "Senior Level",
    pay: "$110/hr",
    location: "Karachi, Pakistan"
  },
  {
    company: "Apple",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5rIxFRNX2QZlnQidGjE75yAg9jR4Jhy3Jgw&s",
    days: "4 days ago",
    jobTitle: "UI Designer",
    tag1: "Internship",
    tag2: "Junior Level",
    pay: "$45/hr",
    location: "Toronto, Canada"
  },
  {
    company: "Spotify",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtbJUliWXK40RqL2lWi67a362b_1SnbOVxNg&sx",
    days: "6 days ago",
    jobTitle: "Creative Developer",
    tag1: "Hybrid",
    tag2: "Mid Level",
    pay: "$85/hr",
    location: "Berlin, Germany"
  },
  {
    company: "Tesla",
    logo: "https://cdn.simpleicons.org/tesla",
    days: "8 days ago",
    jobTitle: "Mobile App Designer",
    tag1: "Contract",
    tag2: "Senior Level",
    pay: "$130/hr",
    location: "California, USA"
  },
  {
    company: "Adobe",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsy9DVbzBn3nlR5glCzV6YT2O3UMU4FHFDRg&s",
    days: "9 days ago",
    jobTitle: "Visual Designer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$90/hr",
    location: "London, UK"
  },
  {
    company: "LinkedIn",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQo0QVf7nGUbrJ_-dWTImBHYP4CNPmfrP-kdA&s",
    days: "10 days ago",
    jobTitle: "Senior Frontend Engineer",
    tag1: "Remote",
    tag2: "Senior Level",
    pay: "$125/hr",
    location: "Sydney, Australia"
  }
];
  return (
    <div className="parent">
      {jobs.map(function(elem , idx){
        return <Card key={idx} logo={elem.logo} name={elem.company} days={elem.days} job={elem.jobTitle} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location} />
      })}
    </div>
  );
};

export default App;
