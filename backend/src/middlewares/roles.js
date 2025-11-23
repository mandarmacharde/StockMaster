export default function requireRoles(roles = []) {
  return (req, res, next) => {
    const role = req.user?.role;
    if (!role || (roles.length && !roles.includes(role))) {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }
    next();
  };
}
