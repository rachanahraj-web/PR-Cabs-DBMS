const VEHICLE_FARES = {
  scooter: 80,
  mini:    150,
  sedan:   250,
  suv:     400,
};

const STATUS = {
  PENDING:     'pending',
  CONFIRMED:   'confirmed',
  IN_PROGRESS: 'in_progress',
  COMPLETED:   'completed',
  CANCELLED:   'cancelled',
};

const ROLES = { ADMIN: 'admin', OWNER: 'owner' };

module.exports = { VEHICLE_FARES, STATUS, ROLES };
