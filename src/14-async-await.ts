// Promises in Typescript

function fetchUser(id: number): Promise<{ id: number; name: string }> {
  return new Promise((resolve, reject) => {
    return setTimeout(() => {
      resolve({ id, name: "Sam" });
    }, 1000);
  });
}

//Async/await

async function getUserDetails(id: number): Promise<void> {
  try {
    const details = await fetchUser(id);
    console.log(details.name);
  } catch (error) {
    console.error("error");
  }
}

// Generic async function

async function getData<T>(url: string): Promise<T> {
  const resp = await fetch(url);
  return resp.json();
}
