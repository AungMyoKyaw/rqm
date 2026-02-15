/**
 * Random Quote Machine
 * Fetches random quotes from the Quotable API and allows sharing on Twitter
 *
 * @author Aung Myo Kyaw
 * @version 2.0.0
 */

(function () {
  "use strict";

  const CONFIG = {
    API_URL: "https://api.quotable.io/random",
    ANIMATION_CLASS: "animate__bounceInLeft",
    ANIMATION_DURATION: 1000,
    TWITTER_INTENT_URL: "https://twitter.com/intent/tweet",
    ERROR_MESSAGE: {
      message: "Unable to get data! Please try again.",
      author: "Aung Myo Kyaw",
    },
  };

  const DOM = {
    quote: $("#quote"),
    author: $("#author"),
    newQuoteBtn: $("#new"),
    tweetBtn: $("#tweet"),
  };

  const ERROR_MESSAGES = {
    NETWORK_ERROR: "Network error. Please check your connection.",
    API_ERROR: "Unable to fetch quote. Please try again later.",
    UNKNOWN_ERROR: "An unexpected error occurred.",
  };

  /**
   * Escapes HTML special characters to prevent XSS attacks
   * @param {string} text - The text to escape
   * @returns {string} - The escaped text
   */
  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  /**
   * Displays a quote with the given content and author
   * @param {string} content - The quote content
   * @param {string} author - The quote author
   */
  function displayQuote(content, author) {
    const safeContent = escapeHtml(content);
    const safeAuthor = escapeHtml(author);

    DOM.quote.html('"' + safeContent + '"');
    DOM.author.html(safeAuthor);

    animateElements();
  }

  /**
   * Displays an error message to the user
   */
  function displayError() {
    DOM.quote.html(CONFIG.ERROR_MESSAGE.message);
    DOM.author.html(CONFIG.ERROR_MESSAGE.author);
  }

  /**
   * Adds animation classes to quote elements
   */
  function animateElements() {
    DOM.quote.add(DOM.author).addClass("animate__animated " + CONFIG.ANIMATION_CLASS);

    DOM.quote.one("animationend webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend", function () {
      DOM.quote.add(DOM.author).removeClass("animate__animated " + CONFIG.ANIMATION_CLASS);
    });
  }

  /**
   * Handles API errors and displays appropriate error messages
   * @param {Object} jqXHR - The jQuery XHR object
   * @param {string} textStatus - The status of the request
   * @param {string} errorThrown - The error thrown
   */
  function handleApiError(jqXHR, textStatus, errorThrown) {
    console.error("API Error:", {
      status: jqXHR.status,
      textStatus: textStatus,
      error: errorThrown,
    });

    let errorMessage = ERROR_MESSAGES.UNKNOWN_ERROR;

    if (textStatus === "timeout") {
      errorMessage = ERROR_MESSAGES.NETWORK_ERROR;
    } else if (jqXHR.status === 0) {
      errorMessage = ERROR_MESSAGES.NETWORK_ERROR;
    } else if (jqXHR.status >= 400 && jqXHR.status < 500) {
      errorMessage = ERROR_MESSAGES.API_ERROR;
    } else if (jqXHR.status >= 500) {
      errorMessage = ERROR_MESSAGES.API_ERROR;
    }

    displayError();
  }

  /**
   * Fetches a random quote from the API
   */
  function getQuote() {
    $.ajax({
      url: CONFIG.API_URL,
      type: "GET",
      dataType: "json",
      timeout: 10000,
      success: function (data) {
        if (data && data.content && data.author) {
          displayQuote(data.content, data.author);
        } else {
          displayError();
        }
      },
      error: handleApiError,
    });
  }

  /**
   * Opens a tweet window with the given URL
   * @param {string} url - The Twitter intent URL
   */
  function openTweetWindow(url) {
    const windowFeatures = "width=550,height=420,menubar=no,toolbar=no,location=no,status=no";
    window.open(url, "_blank", windowFeatures);
  }

  /**
   * Opens a tweet dialog with the current quote
   */
  function tweetQuote() {
    const quote = DOM.quote.text();
    const author = DOM.author.text();

    if (!quote) {
      console.warn("No quote available to tweet");
      return;
    }

    const tweetText = quote + "\n- " + author;
    const tweetUrl = CONFIG.TWITTER_INTENT_URL + "?text=" + encodeURIComponent(tweetText);

    openTweetWindow(tweetUrl);
  }

  /**
   * Initializes the application
   */
  function init() {
    getQuote();

    DOM.newQuoteBtn.on("click", getQuote);
    DOM.tweetBtn.on("click", tweetQuote);
  }

  $(document).ready(init);
})();
