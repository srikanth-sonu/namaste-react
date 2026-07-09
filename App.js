const articleWrapper = React.createElement(
  "article",
  { className: "post-container", id: "post-101" },
  [
    React.createElement("header", { className: "post-header" }, [
      React.createElement("img", {
        src: "avatar.jpg",
        alt: "User Profile",
        className: "avatar",
      }),
      React.createElement(
        "div",
        {
          className: "user-info",
        },
        [
          React.createElement("h3", {}, "John Doe"),
          React.createElement("span", { className: "timestamp" }, "2 mins ago"),
        ],
      ),
    ]),
    React.createElement("section", { className: "post-content" }, [
      React.createElement(
        "p",
        {},
        "Learning React fundamentals from scratch using raw CDN links! 🚀",
      ),
      React.createElement(
        "div",
        {
          className: "tags-wrapper",
        },
        [
          React.createElement("span", {}, "#reactjs"),
          React.createElement("span", {}, "#webdev"),
        ],
      ),
    ]),
    ,
    React.createElement(
      "div",
      { className: "post-actions", style: { display: "flex", gap: "10px" } },
      [
        React.createElement(
          "button",
          {
            className: "active",
            id: "like-btn",
          },
          "Like (24)",
        ),
        React.createElement(
          "button",
          {
            id: "comment-btn",
          },
          "Comment",
        ),
        React.createElement(
          "button",
          {
            id: "share-btn",
          },
          "Share",
        ),
      ],
    ),
  ],
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(articleWrapper);
