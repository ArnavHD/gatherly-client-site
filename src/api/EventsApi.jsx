export const eventsCreatedBy = (email, accessToken) => {
  return fetch(
    `https://gatherly-server-site.vercel.app/my-events?email=${email}`,
    {
      headers: {
        authorization: `Bearer ${accessToken}`,
      },
    },
  ).then((res) => res.json());
};
