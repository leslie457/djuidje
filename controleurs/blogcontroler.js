const Blog = require('../model/blog');

// Stockage temporaire en mémoire (à remplacer par une vraie BDD)
let blogs = [
    {
        id: 1,
        titre: 'Mon Premier Blog',
        contenu: 'Contenu du blog',
        auteur: 'Brenda',
        dateCreation: new Date()
    }
];

console.log('[CONTROLLER] Chargement des contrôleurs de blog...');

// Récupérer tous les blogs
const getAllBlogs = async (req, res) => {
    console.log('[CONTROLLER] getAllBlogs - Récupération depuis MySQL');
    try {
        const blogs = await Blog.findAll({
            order: [['dateCreation', 'DESC']]
        });
        console.log('[CONTROLLER] getAllBlogs - Nombre de blogs:', blogs.length);
        res.status(200).json({
            success: true,
            data: blogs,
            count: blogs.length
        });
    } catch (error) {
        console.error('[CONTROLLER] Erreur getAllBlogs:', error.message);
        res.status(500).json({
            success: false,
            error: 'Erreur lors de la récupération des blogs'
        });
    }
};

// Récupérer un blog par ID
const getBlogById = async (req, res) => {
    console.log('[CONTROLLER] getBlogById - ID:', req.params.id);
    try {
        const blog = await Blog.findByPk(req.params.id);
        if (!blog) {
            console.log('[CONTROLLER] Blog non trouvé - ID:', req.params.id);
            return res.status(404).json({
                success: false,
                error: 'Blog non trouvé'
            });
        }
        res.status(200).json({
            success: true,
            data: blog
        });
    } catch (error) {
        console.error('[CONTROLLER] Erreur getBlogById:', error.message);
        res.status(500).json({
            success: false,
            error: 'Erreur lors de la récupération du blog'
        });
    }
};

// Créer un nouveau blog
const createBlog = async (req, res) => {
    console.log('[CONTROLLER] createBlog - Données reçues:', req.body);
    try {
        const { titre, contenu, auteur } = req.body;

        if (!titre || !contenu || !auteur) {
            console.log('[CONTROLLER] Données manquantes pour createBlog');
            return res.status(400).json({
                success: false,
                error: 'Titre, contenu et auteur sont requis'
            });
        }

        const newBlog = await Blog.create({
            titre,
            contenu,
            auteur
        });

        console.log('[CONTROLLER] Blog créé avec succès - ID:', newBlog.id);

        res.status(201).json({
            success: true,
            message: 'Blog créé avec succès',
            data: newBlog
        });
    } catch (error) {
        console.error('[CONTROLLER] Erreur createBlog:', error.message);
        res.status(500).json({
            success: false,
            error: 'Erreur lors de la création du blog'
        });
    }
};

// Mettre à jour un blog
const updateBlog = async (req, res) => {
    console.log('[CONTROLLER] updateBlog - ID:', req.params.id, '- Données:', req.body);
    try {
        const blog = await Blog.findByPk(req.params.id);

        if (!blog) {
            console.log('[CONTROLLER] Blog non trouvé pour update - ID:', req.params.id);
            return res.status(404).json({
                success: false,
                error: 'Blog non trouvé'
            });
        }

        const { titre, contenu, auteur } = req.body;
        if (titre) blog.titre = titre;
        if (contenu) blog.contenu = contenu;
        if (auteur) blog.auteur = auteur;

        await blog.save();
        console.log('[CONTROLLER] Blog mis à jour avec succès - ID:', req.params.id);

        res.status(200).json({
            success: true,
            message: 'Blog mis à jour avec succès',
            data: blog
        });
    } catch (error) {
        console.error('[CONTROLLER] Erreur updateBlog:', error.message);
        res.status(500).json({
            success: false,
            error: 'Erreur lors de la mise à jour du blog'
        });
    }
};

// Supprimer un blog
const deleteBlog = async (req, res) => {
    console.log('[CONTROLLER] deleteBlog - ID:', req.params.id);
    try {
        const blog = await Blog.findByPk(req.params.id);

        if (!blog) {
            console.log('[CONTROLLER] Blog non trouvé pour suppression - ID:', req.params.id);
            return res.status(404).json({
                success: false,
                error: 'Blog non trouvé'
            });
        }

        await blog.destroy();
        console.log('[CONTROLLER] Blog supprimé avec succès - ID:', req.params.id);

        res.status(200).json({
            success: true,
            message: 'Blog supprimé avec succès',
            data: blog
        });
    } catch (error) {
        console.error('[CONTROLLER] Erreur deleteBlog:', error.message);
        res.status(500).json({
            success: false,
            error: 'Erreur lors de la suppression du blog'
        });
    }
};

module.exports = {
    getAllBlogs,
    getBlogById,
    createBlog,
    updateBlog,
    deleteBlog
};
