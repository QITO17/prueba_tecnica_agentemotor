const { Client } = require("./models/Client.models");
const { Policy } = require("./models/Policy.models");
const { ContactAction } = require("./models/ContactAction.models");

const initModels = () => {
    Client.hasMany(Policy, { foreignKey: 'clientId' });
    Policy.belongsTo(Client, { foreignKey: 'clientId' });

    Policy.hasMany(ContactAction, { foreignKey: 'policyId' });
    ContactAction.belongsTo(Policy, { foreignKey: 'policyId' });

};


module.exports = { initModels };