/**
 * Affiche la page "À propos"
 * 
 * @param {*} req 
 * @param {*} res 
 */
exports.index = (req, res) => {
    res.render('pages/about/index', { 
        title: `À propos`, 
        message: `Ceci est la page à propos.` 
    });
};