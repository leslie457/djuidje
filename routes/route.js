const express = require('express');
const router = express.Router();
const blogController = require('../controleurs/blogcontroler');

console.log('[ROUTES] Chargement des routes...');

/**
 * @swagger
 * tags:
 *   name: Health
 *   description: Vérification de l'API
 */
/**
 * @swagger
 * /api/health:
 *   get:
 *     summary: Vérifier l'API
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: API active
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 */
// Route de santé
router.get('/health', (req, res) => {
    console.log('[GET] /api/health - Vérification de l\'API');
    res.status(200).json({ success: true, message: 'API active' });
});

// Routes de blog
/**
 * @swagger
 * tags:
 *   name: Blogs
 *   description: Opérations CRUD sur les blogs
 */
/**
 * @swagger
 * /api/blogs:
 *   get:
 *     summary: Récupérer tous les blogs
 *     tags: [Blogs]
 *     responses:
 *       200:
 *         description: Liste de blogs
 */
router.get('/blogs', (req, res) => {
    console.log('[GET] /api/blogs - Récupérer tous les blogs');
    blogController.getAllBlogs(req, res);
});

/**
 * @swagger
 * /api/blogs/{id}:
 *   get:
 *     summary: Récupérer un blog par ID
 *     tags: [Blogs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Blog trouvé
 *       404:
 *         description: Blog non trouvé
 */
router.get('/blogs/:id', (req, res) => {
    console.log(`[GET] /api/blogs/:id - Récupérer blog ID: ${req.params.id}`);
    blogController.getBlogById(req, res);
});

/**
 * @swagger
 * /api/blogs:
 *   post:
 *     summary: Créer un blog
 *     tags: [Blogs]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               titre:
 *                 type: string
 *               contenu:
 *                 type: string
 *               auteur:
 *                 type: string
 *     responses:
 *       201:
 *         description: Blog créé
 */
router.post('/blogs', (req, res) => {
    console.log('[POST] /api/blogs - Créer un nouveau blog', req.body);
    blogController.createBlog(req, res);
});

/**
 * @swagger
 * /api/blogs/{id}:
 *   put:
 *     summary: Mettre à jour un blog
 *     tags: [Blogs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               titre:
 *                 type: string
 *               contenu:
 *                 type: string
 *               auteur:
 *                 type: string
 *     responses:
 *       200:
 *         description: Blog mis à jour
 *       404:
 *         description: Blog non trouvé
 */
router.put('/blogs/:id', (req, res) => {
    console.log(`[PUT] /api/blogs/:id - Mettre à jour blog ID: ${req.params.id}`, req.body);
    blogController.updateBlog(req, res);
});

/**
 * @swagger
 * /api/blogs/{id}:
 *   delete:
 *     summary: Supprimer un blog
 *     tags: [Blogs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Blog supprimé
 *       404:
 *         description: Blog non trouvé
 */
router.delete('/blogs/:id', (req, res) => {
    console.log(`[DELETE] /api/blogs/:id - Supprimer blog ID: ${req.params.id}`);
    blogController.deleteBlog(req, res);
});

console.log('[ROUTES] Routes de blog enregistrées');

module.exports = router;
