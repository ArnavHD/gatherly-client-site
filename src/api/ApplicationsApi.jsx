export const myApplicationPromise = (email, accessToken) => {
  return fetch(
    `https://gatherly-server-site.vercel.app/applications?email=${email}`,
    {
      headers: {
        authorization: `Bearer ${accessToken}`,
      },
    },
  ).then((res) => res.json());
};
