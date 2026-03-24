// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage"
import {
  getDatabase,
  ref,
  push,
  set,
  onChildAdded,
  query,
  remove,
  onChildRemoved,
  update,
  onChildChanged,
} from "firebase/database";
// import { getAnalytics } from "firebase/analytics"; // Only for web
import {
  AuthErrorCodes,
  createUserWithEmailAndPassword,
  initializeAuth,
  signInWithEmailAndPassword,
  signOut,
  getReactNativePersistence,
  onAuthStateChanged
} from "firebase/auth";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAiN3d53pJsfg9qfKBAmDwaKxlkTu75Sqw",
  authDomain: "todo-list-94d30.firebaseapp.com",
  databaseURL: "https://todo-list-94d30-default-rtdb.firebaseio.com",
  projectId: "todo-list-94d30",
  storageBucket: "todo-list-94d30.appspot.com", // fixed here
  messagingSenderId: "702911802207",
  appId: "1:702911802207:web:9ca7381d84a0c6d2a524ea",
  measurementId: "G-Y16H7BH151",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app); // use only if you're on web
const auth = initializeAuth(app,{
  persistence:getReactNativePersistence(ReactNativeAsyncStorage)
});

export function getFbAuth(){
  return auth;
}

// Add todo to Firebase Realtime Database
export function addTodo(todo) {
  const db = getDatabase(app);
  const userid = auth.currentUser.uid
  const listRef = ref(db,"users/" + userid + "/list");
  const newTodoRef = push(listRef);
  set(newTodoRef, {
    id: newTodoRef?.key || Date().valueOf(),
    todo: todo.todo,
    completed: false,
  });
}

export function watchList(callBackFn) {
  const db = getDatabase(app);
  const userid = auth.currentUser.uid
  const listRef = ref(db,"users/" + userid + "/list");

  const unSubribe = onChildAdded(listRef, (snapsort) => {
    if (snapsort.exists()) {
      callBackFn(snapsort.val());
    }
  });
  return unSubribe;
}
export function deleteTodo(todoid) {
  const db = getDatabase(app);
  const userid = auth.currentUser.uid;
  const deleteRef = ref(db, "users/" + userid + "/list/" + todoid);
  return remove(deleteRef);
}

export function removeItemCallBackfn(callBackFn) {
  const db = getDatabase(app);
  const userid = auth.currentUser.uid;
  const unSubribe = onChildRemoved(ref(db, "users/" + userid + "/list"), (snapshot) => {
    if (snapshot.exists()) {
      callBackFn(snapshot.val());
    }
  });
  return unSubribe;
}

// todo compleded

export async function updateCompleted(todo) {
  const db = getDatabase(app);
  const userid = auth.currentUser.uid
  const updateRef = ref(db, "users/" + userid + "/list/" + todo.id); // use todo.id to point to correct child
  await update(updateRef, { completed: !todo.completed });
  console.log("Updated:", todo);
}

export function childChangesCallBack(callBackFn) {
  const db = getDatabase(app);
  const userid = auth.currentUser.uid
  const childeQuery = query(ref(db, "users/" + userid + "/list"));
  const unSubribe = onChildChanged(childeQuery, (snapsort) => {
    if (snapsort.exists()) {
      callBackFn(snapsort.val());
    }
  });
  return unSubribe;
}

// registeruser
export async function register(data) {
  let userdata;
  let errormessage = null;

  try {
    userdata = await createUserWithEmailAndPassword(
      auth,
      data.email,
      data.password
    );
  } catch ({ code, message }) {
    switch (code) {
      case "auth/email-already-in-use":
        errormessage = "Email already exists";
        break;

      case "auth/weak-password":
        errormessage = "Password must be at least 6 characters long";
        break;

      default: {
        errormessage = message;
        break;
      }
    }
    if (errormessage) {
      console.log(errormessage);
      throw new Error(errormessage);
    }
  }
  if (userdata) {
    return userdata.user.uid;
  }
  return null;
}

// login user

export const login = async (data) => {
  try {
    const userCred = await signInWithEmailAndPassword(
      auth,
      data.email,
      data.password
    );
    return userCred.user.uid;
  } catch (error) {
    let errormessage;
    switch (error.code) {
      case "auth/invalid-email":
        errormessage = "Invalid email format.";
        break;
      case "auth/user-not-found":
        errormessage = "User does not exist.";
        break;
      case "auth/wrong-password":
        errormessage = "Incorrect password.";
        break;
      case "auth/missing-email":
        errormessage = "Email is required.";
        break;
      case "auth/missing-password":
        errormessage = "Password is required.";
        break;
      default:
        errormessage = error.message;
        break;
    }
    throw new Error(errormessage);
  }
};

export const signOutUser=async()=>{
  await signOut(auth)
}

//auth state changes

export function ChangeAuth(callBackFn){
  return onAuthStateChanged(auth,(user)=>callBackFn(user))
}