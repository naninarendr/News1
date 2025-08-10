import React, { Component } from 'react';
import Newsitem from './Newsitem';
import PropTypes from 'prop-types';

export class News extends Component {
  static defaultProps = {
    country: 'us',
    pageSize: 10,
    category: 'general',
  };

  static propTypes = {
    country: PropTypes.string,
    pageSize: PropTypes.number,
    category: PropTypes.string,
  };

  captialize = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  };

  constructor(props) {
    super(props);
    this.state = {
      articles: [],
      loading: false,
      page: 1,
    };
    document.title = `${this.captialize(this.props.category)} - Story Stream`;
  }

  async updatenews() {
    let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=ae61e961eb074a69940a96c2c7c1e5ff&page=${this.state.page}&pageSize=${this.props.pageSize}`;
    let data = await fetch(url);
    let parsedData = await data.json();
    let totalPages = Math.ceil(parsedData.totalResults / this.props.pageSize);
    this.setState({ articles: parsedData.articles, totalArticles: parsedData.totalResults, totalPages: totalPages });
  }

  async componentDidMount() {
    this.updatenews();
  }

  previ = async () => {
    this.setState({ page: this.state.page - 1 }, this.updatenews);
  };

  nex = async () => {
    if (this.state.page < this.state.totalPages) {
      this.setState({ page: this.state.page + 1 }, this.updatenews);
    }
  };

  render() {
    return (
      <div
  style={{
    background: 'linear-gradient(135deg, #c19aff3e, #92aea0ff, #c2e6fb97, #8cd1c13d)',
    minHeight: '100vh',
    paddingBottom: '30px',
    paddingTop: '20px'
  }}
>
  <div className="container">
    <h2
      className="text-center"
      style={{
        margin: '35px 0px',
        color: '#2c3e50',
        fontWeight: 'bold',
        textShadow: '1px 1px 2px rgba(255,255,255,0.8)',
      }}
    >
      Story Stream - Top Headlines on {this.captialize(this.props.category)}
    </h2>

    <div className="row">
      {this.state.articles.map((element, index) => (
        <div className="col-md-4" key={index}>
          <div
            style={{
              background: 'linear-gradient(145deg, #ffffff, #f0f0f0)',
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              padding: '10px',
              marginBottom: '20px'
            }}
          >
            <Newsitem
              title={element.title ? element.title.slice(0, 45) : ''}
              description={element.description ? element.description.slice(0, 88) : ''}
              imageUrl={element.urlToImage}
              url={element.url}
              author={element.author}
              publishedAt={element.publishedAt}
              source={element.source.name}
            />
          </div>
        </div>
      ))}
    </div>
    <div className="container d-flex justify-content-between">
      <button
        disabled={this.state.page <= 1}
        type="button"
        className="btn btn-warning fw-bold"
        onClick={this.previ}
      >
        &larr; Previous
      </button>
      <button
        disabled={this.state.page === this.state.totalPages}
        type="button"
        className="btn btn-success fw-bold"
        onClick={this.nex}
      >
        Next &rarr;
      </button>
    </div>
  </div>
</div>

    );
  }
}

export default News;
