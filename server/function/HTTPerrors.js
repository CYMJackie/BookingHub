// turn a question symbol into markup
function esc(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// Return error page with different http error
function renderHttpError({ status, heading, message, path }) {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>${status} - BookingHub</title>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <!--------------------Base style-------------------->
    <link rel="stylesheet" href="/assets/css/base.css">
    <!--------------------Component style-------------------->
    <link rel="stylesheet" href="/assets/css/header.css">
    <link rel="stylesheet" href="/assets/css/sidebar.css">
    <link rel="stylesheet" href="/assets/css/footer.css">
    <!--------------------Media style-------------------->
    <link rel="stylesheet" href="/assets/css/media.css">
    <!--------------------Main style-------------------->
    <link rel="stylesheet" href="/assets/css/HTTPerrors.css">
    <!--------------------Component script-------------------->
    <script src="/assets/js/sidebar.js" defer></script>
</head>
<body>
    <!--------------------Header-------------------->
    <header class="header">
        <!--------------------Title with icon-------------------->
        <div class="title">
            <button onclick="toggleMenu(this)" class="menu" aria-label="Toggle Menu">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#FFFFFF"><path d="M3,18V16H21v2H3Zm0-5V11H21v2H3ZM3,8V6H21V8H3Z"/></svg>
            </button>
            <img class="logo" src="/assets/icon/logo-AIGenerated.png" alt="logo">
            <h1>Booking Hub</h1>
        </div>

        <!--------------------Menu Bar-------------------->
        <nav class="navbar">
            <a href="/index.html">Home</a>
            <a href="/booking.html">Booking</a>
            <a href="/profile.html">Profile</a>
        </nav>
    </header>
    <main class="container">
        <!--------------------SideBar-------------------->
        <nav class="sidebar close">
            <ul>
                <!--------------------Home-------------------->
                <li class="home">
                    <button onclick=toggleSubMenu(this) class="dropdown-btn">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#1f1f1f"><path d="M6,19H9V13h6v6h3V10L12,5.5L6,10v9ZM4,21V9l8-6l8,6V21H13V15H11v6H4Zm8-8.75Z"/></svg>
                        <span>Home</span>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#1f1f1f"><path d="M12,15.4l-6-6L7.4,8L12,12.6L16.6,8L18,9.4l-6,6Z"/></svg>
                    </button>
                    <ul class="sub-menu">
                        <li class="wrapper">
                            <ul>
                                <li>
                                    <a href="/index.html">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#1f1f1f"><path d="M13,9V3h8V9H13ZM3,13V3h8V13H3Zm10,8V11h8V21H13ZM3,21V15h8v6H3ZM5,11H9V5H5v6Zm10,8h4V13H15v6ZM15,7h4V5H15V7ZM5,19H9V17H5v2Zm4-8Zm6-4Zm0,6ZM9,17Z"/></svg>
                                        <span>Dashboard</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="/index.html#dashboard-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#1f1f1f"><path d="M5,22q-0.83,0-1.41-0.59T3,20V6Q3,5.18 3.59,4.59T5,4H6V2H8V4h8V2h2V4h1q0.83,0 1.41,0.59Q21,5.18 21,6V20q0,0.82-0.59,1.41T19,22H5Zm0-2H19V10H5V20ZM5,8H19V6H5V8ZM5,8V6V8Zm2,6V12H17v2H7Zm0,4V16h7v2H7Z"/></svg>
                                        <span>To-do</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="/index.html#dashboard-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#1f1f1f"><path d="M5,22q-0.83,0-1.41-0.59T3,20V6Q3,5.18 3.59,4.59T5,4H6V2H8V4h8V2h2V4h1q0.83,0 1.41,0.59Q21,5.18 21,6V20q0,0.82-0.59,1.41T19,22H5Zm0-2H19V10H5V20ZM5,8H19V6H5V8ZM5,8V6V8Zm7,6q-0.42,0-0.71-0.29Q11,13.43 11,13t0.29-0.71T12,12t0.71,0.29T13,13t-0.29,0.71T12,14ZM7.29,13.71Q7,13.43 7,13t0.29-0.71T8,12t0.71,0.29T9,13T8.71,13.71T8,14q-0.42,0-0.71-0.29ZM16,14q-0.42,0-0.71-0.29Q15,13.43 15,13t0.29-0.71T16,12q0.43,0 0.71,0.29T17,13t-0.29,0.71T16,14Zm-4,4q-0.42,0-0.71-0.29Q11,17.43 11,17t0.29-0.71T12,16t0.71,0.29T13,17t-0.29,0.71T12,18ZM7.29,17.71Q7,17.43 7,17t0.29-0.71T8,16t0.71,0.29T9,17T8.71,17.71T8,18q-0.42,0-0.71-0.29ZM16,18q-0.42,0-0.71-0.29Q15,17.43 15,17t0.29-0.71T16,16q0.43,0 0.71,0.29T17,17t-0.29,0.71T16,18Z"/></svg>
                                        <span>Calendar</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="/index.html#announcement">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#1f1f1f"><path d="M4,19V17H6V10Q6,7.93 7.25,6.31T10.5,4.2V3.5q0-0.63 0.44-1.06T12,2t1.06,0.44T13.5,3.5V4.2q2,0.5 3.25,2.11T18,10v7h2v2H4Zm8-7.5ZM12,22q-0.82,0-1.41-0.59T10,20h4q0,0.82-0.59,1.41T12,22ZM8,17h8V10q0-1.65-1.17-2.82T12,6T9.18,7.18T8,10v7Z"/></svg>
                                        <span>Announcement</span>
                                    </a>
                                </li>
                            </ul>
                        </li>
                    </ul>
                </li>
    
                <!--------------------Booking-------------------->
                <li class="booking">
                    <a href="/booking.html">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#1f1f1f"><path d="M17,22V19H14V17h3V14h2v3h3v2H19v3H17ZM5,20q-0.83,0-1.41-0.59T3,18V6Q3,5.18 3.59,4.59T5,4H6V2H8V4h6V2h2V4h1q0.82,0 1.41,0.59Q19,5.18 19,6v6.1q-0.5-0.08-1-0.08T17,12.1V10H5v8h7q0,0.5 0.08,1t0.28,1H5ZM5,8H17V6H5V8ZM5,8V6V8Z"/></svg>
                        <span>Booking</span>
                    </a>
                </li>
    
                <!--------------------Profile-------------------->
                <li class="profile">
                    <button onclick=toggleSubMenu(this) class="dropdown-btn">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#1f1f1f"><path d="M7.18,10.83Q6,9.65 6,8T7.18,5.18T10,4t2.83,1.18T14,8t-1.17,2.82T10,12T7.18,10.83ZM2,20V17.2q0-0.82 0.43-1.55t1.17-1.1q1.27-0.65 2.88-1.1T10,13q0.2,0 0.35,0t0.3,0.05q-0.2,0.45-0.34,0.94Q10.18,14.48 10.1,15H10q-1.78,0-3.19,0.45T4.5,16.35Q4.28,16.48 4.14,16.7Q4,16.93 4,17.2V18h6.3q0.15,0.52 0.4,1.04T11.25,20H2Zm14,1l-0.3-1.5q-0.3-0.13-0.56-0.26T14.6,18.9l-1.45,0.45l-1-1.7l1.15-1Q13.25,16.3 13.25,16t0.05-0.65l-1.15-1l1-1.7L14.6,13.1q0.27-0.2 0.54-0.34T15.7,12.5L16,11h2l0.3,1.5q0.3,0.13 0.56,0.27q0.26,0.15 0.54,0.38l1.45-0.5l1,1.75l-1.15,1q0.05,0.3 0.05,0.62T20.7,16.65l1.15,1l-1,1.7L19.4,18.9q-0.28,0.2-0.54,0.34T18.3,19.5L18,21H16Zm2.41-3.59Q19,16.83 19,16t-0.59-1.41T17,14t-1.41,0.59T15,16t0.59,1.41T17,18t1.41-0.59Zm-7-8Q12,8.82 12,8T11.41,6.59T10,6Q9.18,6 8.59,6.59Q8,7.18 8,8T8.59,9.41T10,10t1.41-0.59ZM10,8Zm0.3,10Z"/></svg>
                        <span>Profile</span>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#1f1f1f"><path d="M12,15.4l-6-6L7.4,8L12,12.6L16.6,8L18,9.4l-6,6Z"/></svg>
                    </button>
                    <ul class="sub-menu">
                        <li class="wrapper">
                            <ul>
                                <li>
                                    <a href="/profile.html">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#1f1f1f"><path d="M8.71,16.71Q9,16.43 9,16T8.71,15.29T8,15q-0.42,0-0.71,0.29T7,16t0.29,0.71T8,17t0.71-0.29Zm0-4Q9,12.43 9,12T8.71,11.29T8,11q-0.42,0-0.71,0.29T7,12t0.29,0.71T8,13t0.71-0.29Zm0-4Q9,8.42 9,8Q9,7.57 8.71,7.29T8,7Q7.58,7 7.29,7.29T7,8Q7,8.42 7.29,8.71T8,9T8.71,8.71ZM11,17h6V15H11v2Zm0-4h6V11H11v2Zm0-4h6V7H11V9ZM5,21q-0.83,0-1.41-0.59T3,19V5Q3,4.17 3.59,3.59T5,3H19q0.83,0 1.41,0.59T21,5V19q0,0.82-0.59,1.41T19,21H5Zm0-2H19V5H5V19ZM5,5V19V5Z"/></svg>
                                        <span>My Booking</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="/profile.html">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#1f1f1f"><path d="M12,21q-3.45,0-6.01-2.29Q3.43,16.43 3.05,13H5.1q0.35,2.6 2.31,4.3T12,19q2.93,0 4.96-2.04Q19,14.93 19,12q0-2.93-2.04-4.96T12,5Q10.28,5 8.78,5.8T6.25,8H9v2H3V4H5V6.35q1.28-1.6 3.11-2.47T12,3q1.88,0 3.51,0.71t2.85,1.93t1.93,2.85T21,12t-0.71,3.51t-1.93,2.85t-2.85,1.93T12,21Zm2.8-4.8L11,12.4V7h2v4.6l3.2,3.2l-1.4,1.4Z"/></svg>
                                        <span>History</span>
                                    </a>
                                </li>
                            </ul>
                        </li>
                    </ul>
                </li>
            </ul>
        </nav>
        
        <!--------------------Main content-------------------->
        <div class="main">
            <h1>${heading}</h1>
            <p class="hint">${message} <code>${esc(path)}</code>.</p>
        </div>
    </main>
    <!--------------------Footer-------------------->
    <footer class="footer">
        <div class="copyright">
            <p>&copy; 2026 BookingHub. All rights reserved.</p>
        </div>
    </footer>
</body>
</html>`;
}

// return with 404 error
function notFound(path){
    return renderHttpError({
        status: 404,
        heading: '404 Not Found',
        message: 'Nothing is served at',
        path
    });
}

module.exports = { notFound };