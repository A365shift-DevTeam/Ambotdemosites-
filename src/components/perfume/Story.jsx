import React from 'react';
import { motion } from 'framer-motion';
import './Story.css';

const Story = () => {
    return (
        <section className="story-section" id="notes">
            <div className="grid-container">
                <motion.div
                    className="text-content"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 1 }}
                >
                    <h4>The Composition</h4>
                    <h3>Notes from the Deep Woods</h3>

                    <div className="note-group">
                        <h5>Top Notes</h5>
                        <p>Bergamot, Wild Fennel, Morning Dew</p>
                    </div>

                    <div className="note-group">
                        <h5>Heart Notes</h5>
                        <p>Green Tea, Jasmine Sambac, Violet Leaf</p>
                    </div>

                    <div className="note-group">
                        <h5>Base Notes</h5>
                        <p>Oakmoss, Vetiver, White Amber</p>
                    </div>
                </motion.div>

                <motion.div
                    className="image-content"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2 }}
                >
                    <img src="/perfume/assets/bottle-texture.png" alt="Bottle Texture Close-up" />
                </motion.div>
            </div>
        </section>
    );
};

export default Story;
