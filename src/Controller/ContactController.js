/**
 * Affiche la page de contact
 * 
 * @param {*} req 
 * @param {*} res 
 */
exports.index = (req, res) => {
    res.render('pages/contact/index', { 
        title: `Contact`, 
        message: `N'hésitez pas à nous contacter !` 
    });
};