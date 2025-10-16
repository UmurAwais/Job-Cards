import React from 'react';
import { Bookmark } from 'lucide-react';

const Cards = ({ imgSrc, companyName, postedTime, jobTitle, jobType, jobType2, hourlyRate, location }) => {
  return (
    <div className="parent">
      <div className="card">
        <div className="top">
          <div className="first">
            <img src={imgSrc} alt={companyName} />
            <button className="save-btn">
              Save <Bookmark style={{ background: 'transparent', width: 16, height: 16 }} />
            </button>
          </div>

          <div className="second">
            <h3>
              {companyName} <span>{postedTime}</span>
            </h3>
            <h2>{jobTitle}</h2>
            <button>{jobType}</button> <button>{jobType2}</button>
          </div>
        </div>

        <hr className="divider" />

        <div className="third">
          <div className="price">
            <h4>{hourlyRate}</h4>
            <span>{location}</span>
          </div>

          <div className="btn">
            <button>Apply Now</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cards;
