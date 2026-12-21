# react-course

# parcel
- Dev build
- local server
- HMR i.e. hot module replacement (ex change the heading and save it will be reflected on the browser without refreshing)
- File watching algorithm - written using c++
- Caching - faster builds
- Minification for production builds i.e. optimization
- Bundling
- parcel
- Consistent hashing
- Code splitting
- Differential bundling - support older bundles
- Error handling - show error in development mode
- Diagnostic - shows how much time is taken to build the code
- https - suppose you want to test the app in https instead of http it will serve in https too
- tree shaking - it will remove unused files for you as well


 #redux toolkit
 - Install @reduxjs/toolkit and react-redux
 - Build store 
 - connect our store to our app
 - slice (cartSlice)
 - dispatch(action)
 - selector

 #setting up Testing in our app
 - Install React Testing Library
 - Installed jest
 - Installed Babel dependencies
 - Configure Babel
 - Configure Parcel Config file to disable default babel transpilation
 - Jest -npx create-jest
 - install jsdom library
 - Install  @babel/preset-react - to enable jsx work in test cases
 - include  @babel/preset-react  - inside babel config
 - install npm i -D @testing-library/jest-dom

