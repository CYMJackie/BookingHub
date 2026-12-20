# README

## I. Prerequisites
- **Node.js**: v25.4.0
- **npm**: 11.7.0
- **SQLite**: SQLite3

## II. Installation
- **1.** Open https://nodejs.org/en/download 
- **2.** Choose your operating system and architecture (almost X64)
- **3.** Click the installer or standalone binary only if no installer is here
- **4.** Open the installer and follow the steps
- **5.** Open the Command Prompt:
  - Windows: click win + r and input "cmd", then press enter
  - Mac: click command + space and input "terminal", then press return
- **6.** Enter "node -v" and "npm -v" to check whether the node.js is installed successfully (Show version identifier if success)
- **7.** Enter "npm install express" after node.js and npm is successfully installed
- **8.** Enter "npm list express" to check whether the express package is successfully installed (Show version identifier if success)
- **9.** Enter "npm install sqlite3" after node.js and npm is successfully installed
- **10.** Enter "npm list sqlite3" to check whether the express package is successfully installed (Show version identifier if success)


## III. Database setup
- **Operate the system**: 
  - The database with schema and seed would build when there is no database file yet.

## IV. Run
### Server side
- **1.** Open the Command Prompt:
  - Windows: click win + r and input "cmd", then press enter
  - Mac: click command + space and input "terminal", then press return
- **2.** Copy your file path of the server.js (Hint: the file path would be ...\Booking System\server)
- **3.** In your prompt, enter "cd YourPath" to change the directory
- **4.** Enter "node server.js" to operate the server
- **5.** If running successfully the panel would show: \
  Listening on http://localhost:3000 \
  [DB Success] main database operated: "bookinghub.db file path" \
  [DB Success] schema operated: "schema.sql file path" \
  [DB Success] seed operated: "seed.sql file path" \
### Client side
- **1.** After operating the server, user can open web pages in any devices when share the same local area network (same wifi or mobile data)
- **2.** Open the Command Prompt on the device which running the server
- **3.** Enter "ipconfig" to find out the IPv4 address of that device
- **4.** Information (User can open with UPL below + IPv4 address)
  - Default Port: 3000
  - URL for home: http://"IPv4 address":3000
  - URL for booking: http://"IPv4 address":3000#booking.html
  - URL for profile: http://"IPv4 address":3000#profile.html

## V. Test accounts
**1.** Admin who has 2 organizations without booking
  - username: admin_alex
  - password: 12345678
**2.** User who without any booking
  - username: user_bella
  - password: 12345678
**3.** User who has 12 bookings
  - username: user_chris
  - password: qwertyui
**4.** Admin who has 1 organization and 11 bookings
  - username: admin_mary
  - password: qwertyui
**5.** User who has 7 bookings
  - username: user_david
  - password: asdfghjk

## VI. Known Limitations
- Organization CRUD is not implemented \
  CRUD of organization can be modified on seed.sql
- The active colour on the sidebar is only shown the opened pages but not opened fields