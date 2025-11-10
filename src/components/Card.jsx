import React from 'react'
import {Bookmark} from 'lucide-react'
import {ArrowRight} from 'lucide-react'

const card = (props) => {
  return (
    <div>
      <div className="card">
        <div className="main">
          <div className="top">
            <h4>{props.rate}</h4>
            <Bookmark />
          </div>
          <div className="center">
            <h1>{props.title}</h1>
            <ArrowRight />
          </div>
        </div>
        <div className="footer">
          <div className="footer-in">
            <img src={props.logo} alt="" />
            <h4>{props.position}</h4>
          </div>
          <button>View</button>
        </div>
      </div>
    </div>
  )
}

export default card
