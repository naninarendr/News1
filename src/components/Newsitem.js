import React, { Component } from 'react'

export class Newsitem extends Component {
 
  render(){
    let {title,description,imageUrl,url,author,publishedAt, source} = this.props;
    return (
      <div className='my-3'>
       <div className="card" >
               <span className="position-absolute top-0 translate-middle badge rounded-pill bg-danger" style={{left:"88%", zIndex:"1"}}>{source}</span>
                <img src={!imageUrl?"https://a4.espncdn.com/combiner/i?img=%2Fi%2Fcricket%2Fcricinfo%2F1219926_1296x729.jpg":imageUrl} className="card-img-top" alt="..."/>
                <div className="card-body">
                  <h5 className="card-title">{title}<span className="badge rounded-pill text-bg-success">New</span>
                  
                  </h5>
                  <p className="card-text">{description}....</p>
                  <p className='card-text'><small className='text-muted'>By {!author?"unknown":author} on {new Date(publishedAt).toGMTString()}</small></p>
                  <a href={url} target='blank' className="btn btn-sm btn-primary">Read More</a>
        </div>
         </div>
      </div>
    )
  }
}

export default Newsitem