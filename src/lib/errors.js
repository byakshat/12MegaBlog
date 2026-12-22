const MESSAGES = {
  user_invalid_credentials: "Wrong email or password.",
  user_already_exists: "An account with this email already exists. Try logging in.",
  user_password_mismatch: "Wrong email or password.",
  user_blocked: "This account has been blocked.",
  general_rate_limit_exceeded: "Too many attempts. Please wait a minute and try again.",
  general_resource_blocked: "The blog's backend is paused right now. Please try again later.",
  user_unauthorized: "You are not allowed to do that.",
  general_unauthorized_scope: "Please log in and try again.",
  document_not_found: "This post no longer exists.",
  document_already_exists: "Something went wrong saving the post. Please try again.",
  storage_file_type_unsupported: "That image type is not supported.",
  storage_invalid_file_size: "That image is too large.",
  password_recently_used: "Please choose a different password.",
  password_personal_data: "Password should not contain your name or email.",
}

export function friendlyError(error) {
  if (!error) return "Something went wrong. Please try again."
  if (MESSAGES[error.type]) return MESSAGES[error.type]
  if (error instanceof TypeError || /failed to fetch|network/i.test(error.message || "")) {
    return "Could not reach the server. Check your internet and try again."
  }
  return error.message || "Something went wrong. Please try again."
}
