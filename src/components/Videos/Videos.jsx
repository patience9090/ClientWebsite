import "./Videos.css";

function Videos() {

  const videos = [

    {
      title: "How to Understand Anyone",
      views: "3M Views"
    },

    {
      title: "How to Communicate",
      views: "1.3M Views"
    },

    {
      title: "How to Talk to Difficult People",
      views: "889K Views"
    },

    {
      title: "How to Understand Your Parents",
      views: "756K Views"
    },

    {
      title: "How to Develop Standards & Boundaries",
      views: "284K Views"
    },

    {
      title: "How to Think For Yourself",
      views: "326K Views"
    }

  ];

  return (

    <section className="videos">

      <div className="section-heading">

        <span>POPULAR VIDEOS</span>

        <h2>Start Learning</h2>

        <p>
          Millions of people have watched these conversations
          about psychology, relationships and communication.
        </p>

      </div>

      <div className="video-grid">

        {videos.map((video, index) => (

          <div className="video-card" key={index}>

            <div className="video-thumbnail">

              <span>▶</span>

            </div>

            <div className="video-content">

              <small>{video.views}</small>

              <h3>{video.title}</h3>

              <button>
                Watch on TikTok
              </button>

            </div>

          </div>

        ))}

      </div>

    </section>

  );

}

export default Videos;