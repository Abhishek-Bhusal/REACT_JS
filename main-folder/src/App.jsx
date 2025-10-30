import React from 'react'
import Card from './components/Card'
import {Bookmark} from 'lucide-react'

const App = () => {

    const jobOpenings = [
  {
    companyName: "Google",
    companyLogo: "https://logo.clearbit.com/google.com",
    openingDate: "5 days ago",
    role: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    salaryPerHour: 65,
    location: "Mountain View, USA"
  },
  {
    companyName: "Microsoft",
    companyLogo: "https://logo.clearbit.com/microsoft.com",
    openingDate: "1 week ago",
    role: "Cloud Solutions Architect",
    tag1: "Full Time",
    tag2: "Senior Level",
    salaryPerHour: 80,
    location: "Redmond, USA"
  },
  {
    companyName: "Amazon",
    companyLogo: "https://logo.clearbit.com/amazon.com",
    openingDate: "3 days ago",
    role: "Data Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    salaryPerHour: 70,
    location: "Seattle, USA"
  },
  {
    companyName: "Apple",
    companyLogo: "https://logo.clearbit.com/apple.com",
    openingDate: "2 weeks ago",
    role: "iOS Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    salaryPerHour: 55,
    location: "Cupertino, USA"
  },
  {
    companyName: "Meta",
    companyLogo: "https://logo.clearbit.com/meta.com",
    openingDate: "1 week ago",
    role: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    salaryPerHour: 78,
    location: "Menlo Park, USA"
  },
  {
    companyName: "Netflix",
    companyLogo: "https://logo.clearbit.com/netflix.com",
    openingDate: "4 days ago",
    role: "Machine Learning Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    salaryPerHour: 90,
    location: "Los Gatos, USA"
  },
  {
    companyName: "Tesla",
    companyLogo: "https://logo.clearbit.com/tesla.com",
    openingDate: "6 days ago",
    role: "Software Automation Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    salaryPerHour: 68,
    location: "Palo Alto, USA"
  },
  {
    companyName: "NVIDIA",
    companyLogo: "https://logo.clearbit.com/nvidia.com",
    openingDate: "5 days ago",
    role: "AI Research Scientist",
    tag1: "Part Time",
    tag2: "Senior Level",
    salaryPerHour: 100,
    location: "Santa Clara, USA"
  },
  {
    companyName: "Adobe",
    companyLogo: "https://logo.clearbit.com/adobe.com",
    openingDate: "1 week ago",
    role: "UX Designer",
    tag1: "Full Time",
    tag2: "Mid Level",
    salaryPerHour: 60,
    location: "San Jose, USA"
  },
  {
    companyName: "Intel",
    companyLogo: "https://logo.clearbit.com/intel.com",
    openingDate: "3 days ago",
    role: "Embedded Systems Engineer",
    tag1: "Part Time",
    tag2: "Junior Level",
    salaryPerHour: 50,
    location: "Bangalore, India"
  }
];


  return (
    <div className="parent">
        {jobOpenings.map(function(elem){
            
            return <Card name={elem.companyName} post={elem.role} salary={elem.salaryPerHour} tag1={elem.tag1} 
                    tag2={elem.tag2} logo={elem.companyLogo} date={elem.openingDate} location={elem.location}
            />
        })}
        
    </div>
  )
}

export default App