// src/services/auth.service.js
const { getUser, createUser } = require('../repositories/user.repository.js')

const findUserById = async (id) => {
  return await getUser({ parameter: 'id', value: id });
};

const findUserByEmail = async (email) => {
  const user = await getUser({ parameter: 'email', value: email });
  return user || null;
};

const findUserByUsername = async (username) => {
  const user = await getUser({ parameter: 'username', value: username });
  return user || null;
};

const findUserByGoogleId = async (googleId) => {
  googleId = googleId.toString()
  console.log(typeof(googleId))
  const user = await getUser({ parameter: 'google_id', value: googleId });
  return user || null;
};

const findOrCreateOauthUser = async ({ googleId, email, displayName, avatar }) => {
  let user = await findUserByGoogleId(googleId)
  console.log(user)
  if (user) return user

  if (email) {
    user = await findUserByEmail(email)
    if (user) {
      await db.updateUser(user.id, { google_id: googleId })
      return { ...user, google_id: googleId }
    }
  }

  return await createUser({
    email,
    google_id: googleId,
    username: displayName || email?.split('@')[0] || `user_${Date.now()}`,
    avatar_url: avatar,
    login_type: 'google',
    password_hash: null,
  });
};

module.exports = {
  findUserById,
  findUserByEmail,
  findUserByUsername,
  findOrCreateOauthUser,
};