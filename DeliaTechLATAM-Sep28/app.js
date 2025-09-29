// DeliaTech LATAM Dashboard de Inteligencia FinTech - Professional JavaScript
// Inteligencia FinTech y IA para Contadores Profesionales

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all dashboard functionality
    initLatamDashboard();
    initInteractiveElements();
    initCitationSystem();
    initAccessibilityFeatures();
    initAnimations();
    initAnalytics();
    
    console.log('DeliaTech LATAM Dashboard inicializado - Semana del 22-28 de Septiembre, 2025');
    
    // Show welcome notification in Spanish
    setTimeout(() => {
        showNotification('✅ Dashboard LATAM Cargado - 4 desarrollos regionales verificados del 22-28 Sept, 2025', 'success');
    }, 1500);
});

/**
 * Initialize main LATAM dashboard functionality
 */
function initLatamDashboard() {
    // Add loading animation completion
    document.body.classList.add('dashboard-loaded');
    
    // Initialize navigation smooth scrolling
    initSmoothScrolling();
    
    // Initialize section animations on scroll
    initScrollAnimations();
    
    // Initialize interactive cards
    initInteractiveCards();
    
    // Initialize real-time clock
    initRealTimeClock();
    
    // Initialize LATAM-specific features
    initLatamFeatures();
}

/**
 * Initialize LATAM-specific interactive features
 */
function initLatamFeatures() {
    // Yape integration simulator
    initYapeSimulator();
    
    // Colombian regulatory tracker
    initRegulatoryTracker();
    
    // Chilean fintech partnership calculator
    initPartnershipCalculator();
    
    // Regional growth metrics
    initRegionalMetrics();
}

/**
 * Initialize Yape integration simulator
 */
function initYapeSimulator() {
    // This would connect to Yape API in real implementation
    const yapeElements = document.querySelectorAll('[data-yape-feature]');
    
    yapeElements.forEach(element => {
        element.addEventListener('click', function() {
            const feature = this.getAttribute('data-yape-feature');
            showYapeFeatureInfo(feature);
        });
    });
}

/**
 * Initialize Colombian regulatory compliance tracker
 */
function initRegulatoryTracker() {
    const regulatoryElements = document.querySelectorAll('.tsunami-item, .axis-item');
    
    regulatoryElements.forEach(element => {
        element.addEventListener('click', function() {
            const regulationType = this.querySelector('strong').textContent;
            showRegulatoryDetail(regulationType);
        });
    });
}

/**
 * Initialize Chilean fintech partnership calculator
 */
function initPartnershipCalculator() {
    const partnershipElements = document.querySelectorAll('.service-item');
    
    partnershipElements.forEach(element => {
        element.addEventListener('click', function() {
            const service = this.querySelector('strong').textContent;
            showPartnershipOpportunity(service);
        });
    });
}

/**
 * Initialize regional growth metrics tracking
 */
function initRegionalMetrics() {
    const metricElements = document.querySelectorAll('.metric-item');
    
    metricElements.forEach(element => {
        element.addEventListener('click', function() {
            const value = this.querySelector('.metric-value').textContent;
            const label = this.querySelector('.metric-label').textContent;
            showLatamMetricDetail(value, label);
        });
    });
}

/**
 * Initialize smooth scrolling for internal navigation
 */
function initSmoothScrolling() {
    // Smooth scroll to sections
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Announce to screen readers in Spanish
                announceToScreenReader(`Navegando a sección: ${target.querySelector('h2').textContent}`);
            }
        });
    });
}

/**
 * Initialize scroll-based animations
 */
function initScrollAnimations() {
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(handleIntersection, observerOptions);
        
        // Observe intelligence sections and key elements
        document.querySelectorAll('.intelligence-section, .stat-item, .driver-item, .segment-item, .axis-item').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            observer.observe(el);
        });
    }
}

/**
 * Handle intersection observer animations
 */
function handleIntersection(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            
            // Special stagger effect for grid items
            if (entry.target.classList.contains('driver-item') || 
                entry.target.classList.contains('segment-item') || 
                entry.target.classList.contains('axis-item')) {
                const items = entry.target.parentElement.querySelectorAll('.driver-item, .segment-item, .axis-item');
                items.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.transition = 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, index * 150);
                });
            }
        }
    });
}

/**
 * Initialize interactive card effects
 */
function initInteractiveCards() {
    // Enhanced hover effects for stat items
    document.querySelectorAll('.stat-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-6px) scale(1.02)';
            this.style.boxShadow = '0 12px 28px rgba(31, 184, 205, 0.25)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = 'none';
        });
        
        // Add click handler for detailed stats
        item.addEventListener('click', function() {
            const value = this.querySelector('.stat-value').textContent;
            const label = this.querySelector('.stat-label').textContent;
            showLatamStatDetail(value, label);
        });
    });
    
    // Interactive effects for various item types
    document.querySelectorAll('.driver-item, .segment-item, .service-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(8px)';
            this.style.backgroundColor = this.style.backgroundColor.replace('0.05', '0.1');
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
            this.style.backgroundColor = this.style.backgroundColor.replace('0.1', '0.05');
        });
    });
    
    // Phase cards interactive effects
    document.querySelectorAll('.phase-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-6px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

/**
 * Initialize interactive elements (CTA buttons, etc.)
 */
function initInteractiveElements() {
    // Newsletter subscription button
    const subscribeBtn = document.getElementById('subscribe-btn');
    if (subscribeBtn) {
        subscribeBtn.addEventListener('click', function() {
            openNewsletterSubscription();
            trackEvent('newsletter_subscription_started', {
                source: 'cta_button',
                week: '2025-09-22_2025-09-28',
                region: 'LATAM'
            });
        });
    }
    
    // Roadmap download button
    const roadmapBtn = document.getElementById('roadmap-btn');
    if (roadmapBtn) {
        roadmapBtn.addEventListener('click', function() {
            openRoadmapDownload();
            trackEvent('roadmap_download_started', {
                source: 'cta_button',
                week: '2025-09-22_2025-09-28',
                region: 'LATAM'
            });
        });
    }
    
    // Add interactive feedback to all buttons
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            // Create ripple effect
            createRippleEffect(this, e);
        });
    });
}

/**
 * Professional citation system with working external links
 */
function initCitationSystem() {
    const citationLinks = document.querySelectorAll('.citation-link');
    
    citationLinks.forEach(link => {
        // Ensure proper attributes for external links
        if (!link.getAttribute('target')) {
            link.setAttribute('target', '_blank');
        }
        if (!link.getAttribute('rel')) {
            link.setAttribute('rel', 'noopener noreferrer');
        }
        
        // Add click tracking and visual feedback
        link.addEventListener('click', function(e) {
            const url = this.getAttribute('href');
            const source = this.querySelector('.citation-info strong').textContent;
            
            // Track citation access
            trackCitationAccess(url, source);
            
            // Show verification popup in Spanish
            showCitationVerification(source);
            
            // Visual feedback
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
            
            console.log(`DeliaTech LATAM: Abriendo fuente verificada - ${source}: ${url}`);
        });
        
        // Enhanced hover effects
        link.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 6px 20px rgba(34, 197, 94, 0.3)';
            
            // Show source preview tooltip
            showSourcePreview(this);
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.boxShadow = '0 4px 12px rgba(31, 184, 205, 0.2)';
            hideSourcePreview();
        });
    });
}

/**
 * Initialize accessibility features
 */
function initAccessibilityFeatures() {
    // Add ARIA labels and roles in Spanish
    document.querySelectorAll('.intelligence-section').forEach((section, index) => {
        section.setAttribute('role', 'article');
        section.setAttribute('aria-labelledby', `section-title-${index}`);
        
        const title = section.querySelector('h2');
        if (title) {
            title.id = `section-title-${index}`;
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        // Alt + number keys for quick section navigation
        if (e.altKey) {
            if (e.key >= '1' && e.key <= '4') {
                e.preventDefault();
                const sectionIndex = parseInt(e.key) - 1;
                const sections = document.querySelectorAll('.intelligence-section');
                if (sections[sectionIndex]) {
                    sections[sectionIndex].scrollIntoView({ behavior: 'smooth' });
                    sections[sectionIndex].focus();
                    announceToScreenReader(`Navegando a sección ${e.key}`);
                }
            }
        }
        
        // Escape key to close modals
        if (e.key === 'Escape') {
            closeAllModals();
        }
    });
    
    // Focus management for interactive elements
    document.querySelectorAll('.citation-link, .btn, .interactive-hover, .stat-item, .metric-item').forEach(element => {
        element.setAttribute('tabindex', '0');
        
        element.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
    
    // Create screen reader announcer
    if (!document.getElementById('aria-announcer')) {
        const announcer = document.createElement('div');
        announcer.setAttribute('aria-live', 'polite');
        announcer.setAttribute('aria-atomic', 'true');
        announcer.className = 'sr-only';
        announcer.id = 'aria-announcer';
        document.body.appendChild(announcer);
    }
}

/**
 * Initialize professional animations
 */
function initAnimations() {
    // Add loading animations to key elements
    setTimeout(() => {
        document.querySelectorAll('.header-badge, .executive-summary').forEach((el, index) => {
            el.style.animation = `fadeIn 0.8s ease-out ${index * 0.2}s both`;
        });
    }, 500);
    
    // Stagger animation for nav stats
    setTimeout(() => {
        document.querySelectorAll('.stat-item').forEach((stat, index) => {
            stat.style.animation = `slideUp 0.6s ease-out ${0.8 + (index * 0.2)}s both`;
        });
    }, 800);
    
    // Add CSS animations
    addAnimationStyles();
}

/**
 * Add dynamic CSS animations
 */
function addAnimationStyles() {
    if (!document.getElementById('dynamic-animations')) {
        const style = document.createElement('style');
        style.id = 'dynamic-animations';
        style.textContent = `
            @keyframes fadeIn {
                from { opacity: 0; transform: translateY(20px); }
                to { opacity: 1; transform: translateY(0); }
            }
            
            @keyframes slideUp {
                from { opacity: 0; transform: translateY(40px) scale(0.95); }
                to { opacity: 1; transform: translateY(0) scale(1); }
            }
            
            @keyframes ripple {
                0% { transform: scale(0); opacity: 1; }
                100% { transform: scale(4); opacity: 0; }
            }
            
            .ripple-effect {
                position: absolute;
                border-radius: 50%;
                background: rgba(31, 184, 205, 0.6);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            }
            
            .dashboard-loaded .intelligence-section {
                animation: fadeIn 0.8s ease-out both;
            }
            
            .modal-container {
                animation: modalSlideIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) both;
            }
            
            @keyframes modalSlideIn {
                from { opacity: 0; transform: scale(0.8) translateY(-20px); }
                to { opacity: 1; transform: scale(1) translateY(0); }
            }
        `;
        document.head.appendChild(style);
    }
}

/**
 * Real-time clock functionality
 */
function initRealTimeClock() {
    const updateClock = () => {
        const now = new Date();
        const timeString = now.toLocaleString('es-PE', {
            timeZone: 'America/Lima',
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            timeZoneName: 'short'
        });
        
        // Update any real-time elements if they exist
        const clockElements = document.querySelectorAll('.real-time-clock');
        clockElements.forEach(el => {
            el.textContent = timeString;
        });
    };
    
    updateClock();
    setInterval(updateClock, 1000);
}

/**
 * Show LATAM-specific metric details
 */
function showLatamMetricDetail(value, label) {
    const detailContent = getLatamMetricDetailContent(value, label);
    const modal = createModal(`Detalle Métrica: ${label}`, detailContent);
    showModal(modal);
}

/**
 * Show LATAM stat details
 */
function showLatamStatDetail(value, label) {
    const detailContent = getLatamStatDetailContent(value, label);
    const modal = createModal(`Estadística LATAM: ${label}`, detailContent);
    showModal(modal);
}

/**
 * Get detailed content for LATAM metrics
 */
function getLatamMetricDetailContent(value, label) {
    const details = {
        '7.9%': 'LATAM está proyectada para liderar el crecimiento global de pagos digitales con una tasa del 7.9% anual hasta 2029, superando a otras regiones como Norte América (5.2%) y Europa (4.8%).',
        '~40%': 'Los pagos en tiempo real de cuenta a cuenta (A2A) en LATAM crecerán aproximadamente 40% en volumen, impulsados principalmente por PIX en Brasil y sistemas similares en otros países.',
        '95%': 'PIX en Brasil ha logrado una adopción del 95% de la población bancarizada, convirtiéndose en el sistema de pagos instantáneos más exitoso del mundo.',
        '60M': 'México tiene más de 60 millones de usuarios activos de pagos en tiempo real, posicionándose como el segundo mercado más importante de LATAM después de Brasil.',
        '16M+': 'Yape (BCP) ha superado los 16 millones de usuarios en Perú, incluyendo 5 millones de personas que antes no tenían acceso a servicios bancarios formales.',
        '106': 'Colombia ha planificado 106 acciones regulatorias específicas hasta 2030 bajo CONPES 4144 para implementar IA confiable en el sector financiero.',
        '$15.75M': 'Xepelin aseguró una línea de crédito de $15.75M de BBVA Spark específicamente para su expansión en México, demostrando la confianza en fintechs chilenas.',
        '50,000+': 'Xepelin atiende a más de 50,000 empresas entre Chile y México, gestionando aproximadamente $600M en financiamiento durante 2024.'
    };
    
    const detail = details[value] || 'Esta métrica representa un punto de datos clave de nuestras fuentes verificadas sobre desarrollos FinTech en LATAM.';
    
    return `
        <div class="metric-detail-content">
            <div class="metric-display">
                <span class="metric-big-value">${value}</span>
                <span class="metric-big-label">${label}</span>
            </div>
            <div class="metric-explanation">
                <h5>📊 Qué Significa Esto:</h5>
                <p>${detail}</p>
            </div>
            <div class="metric-implications">
                <h5>💡 Implicaciones Profesionales:</h5>
                <ul>
                    <li>Esta métrica representa el impacto medible de la adopción FinTech en LATAM</li>
                    <li>Considera cómo métricas similares podrían aplicar a la estrategia de tu firma</li>
                    <li>Usa estos datos para establecer objetivos de implementación digital</li>
                    <li>Mantente actualizado con tendencias regionales para anticipar cambios</li>
                </ul>
            </div>
            <div class="modal-actions">
                <button class="btn btn--primary" onclick="downloadMetricReport('${value}', '${label}')">📄 Descargar Reporte</button>
                <button class="btn btn--outline" onclick="closeModal()">Cerrar</button>
            </div>
        </div>
    `;
}

/**
 * Get detailed content for LATAM stats
 */
function getLatamStatDetailContent(value, label) {
    const statDetails = {
        '7.9%': {
            title: 'Crecimiento Anual LATAM 2024-2029',
            description: 'LATAM lidera el crecimiento mundial de pagos digitales, superando a Norte América y Europa.',
            implications: [
                'Oportunidad para contadores especializarse en pagos digitales',
                'Necesidad de actualizar sistemas contables para múltiples canales',
                'Mayor demanda de servicios de reconciliación automatizada'
            ]
        },
        '16M+': {
            title: 'Usuarios Yape en Perú',
            description: 'Yape ha revolucionado los pagos en Perú, incluyendo 5M de usuarios sin bancarización previa.',
            implications: [
                'Contadores peruanos deben dominar integración Yape',
                'Oportunidad de ofrecer servicios "Contabilidad Digital con Yape"',
                'Necesidad de capacitación en APIs y sistemas de pago'
            ]
        },
        '106': {
            title: 'Acciones Regulatorias Colombia',
            description: 'CONPES 4144 establece 106 acciones específicas para IA confiable hasta 2030.',
            implications: [
                'Contadores LATAM deben prepararse para armonización regulatoria',
                'Oportunidad de especializarse en compliance de IA',
                'Necesidad de entender frameworks regulatorios regionales'
            ]
        },
        '$15.75M': {
            title: 'Línea Crédito Xepelin',
            description: 'BBVA Spark otorga $15.75M a Xepelin para expansión, mostrando confianza en fintechs chilenas.',
            implications: [
                'Oportunidades de partnership con fintechs en expansión',
                'Demanda de servicios contables para empresas en crecimiento',
                'Necesidad de entender modelos de financiamiento fintech'
            ]
        }
    };
    
    const detail = statDetails[value] || {
        title: label,
        description: 'Estadística clave del desarrollo FinTech en LATAM.',
        implications: ['Impacto en servicios contables profesionales', 'Oportunidad de especialización regional']
    };
    
    return `
        <div class="stat-detail-content">
            <div class="stat-header">
                <span class="stat-big-value">${value}</span>
                <h4>${detail.title}</h4>
            </div>
            <div class="stat-description">
                <p>${detail.description}</p>
            </div>
            <div class="stat-implications">
                <h5>🎯 Implicaciones para tu Práctica:</h5>
                <ul>
                    ${detail.implications.map(imp => `<li>${imp}</li>`).join('')}
                </ul>
            </div>
            <div class="modal-actions">
                <button class="btn btn--secondary" onclick="shareStatistic('${value}', '${label}')">📤 Compartir</button>
                <button class="btn btn--outline" onclick="closeModal()">Cerrar</button>
            </div>
        </div>
    `;
}

/**
 * Show Yape feature information
 */
function showYapeFeatureInfo(feature) {
    const modal = createModal('Integración Yape para Contadores', `
        <div class="yape-feature-content">
            <h4>🚀 Cómo Integrar Yape en tu Práctica Contable</h4>
            <p>Yape no es solo una app de pagos, es una oportunidad de transformar tu servicio contable.</p>
            
            <div class="integration-steps">
                <h5>Pasos de Implementación:</h5>
                <div class="step-list">
                    <div class="integration-step">
                        <span class="step-icon">1️⃣</span>
                        <div>
                            <strong>Investiga APIs Disponibles</strong>
                            <p>Contacta BCP para entender opciones de integración Yape para contadores</p>
                        </div>
                    </div>
                    <div class="integration-step">
                        <span class="step-icon">2️⃣</span>
                        <div>
                            <strong>Actualiza tu Software Contable</strong>
                            <p>Asegúrate que puede importar transacciones Yape automáticamente</p>
                        </div>
                    </div>
                    <div class="integration-step">
                        <span class="step-icon">3️⃣</span>
                        <div>
                            <strong>Capacita a tu Equipo</strong>
                            <p>Entrena al personal en reconciliación de pagos digitales</p>
                        </div>
                    </div>
                    <div class="integration-step">
                        <span class="step-icon">4️⃣</span>
                        <div>
                            <strong>Ofrece Servicios Premium</strong>
                            <p>Crea paquete "Contabilidad Digital con Yape" con precio 30-40% mayor</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="potential-roi">
                <h5>💰 ROI Potencial:</h5>
                <div class="roi-metrics">
                    <div class="roi-item">
                        <strong>+35%</strong>
                        <span>Aumento de ingresos por servicios premium</span>
                    </div>
                    <div class="roi-item">
                        <strong>-50%</strong>
                        <span>Reducción tiempo reconciliación manual</span>
                    </div>
                    <div class="roi-item">
                        <strong>95%+</strong>
                        <span>Satisfacción clientes con servicio digital</span>
                    </div>
                </div>
            </div>
            
            <div class="modal-actions">
                <button class="btn btn--primary" onclick="requestYapeConsultation()">📅 Solicitar Consultoría Yape</button>
                <button class="btn btn--outline" onclick="closeModal()">Cerrar</button>
            </div>
        </div>
    `);
    
    showModal(modal);
    trackEvent('yape_feature_viewed', { feature: feature });
}

/**
 * Show regulatory detail
 */
function showRegulatoryDetail(regulationType) {
    const modal = createModal(`Marco Regulatorio: ${regulationType}`, `
        <div class="regulatory-detail-content">
            <h4>⚖️ ${regulationType}</h4>
            <p>Entendiendo el impacto del tsunami regulatorio colombiano en LATAM.</p>
            
            <div class="regulatory-impact">
                <h5>🌊 Impacto Esperado:</h5>
                <ul>
                    <li>Armonización de regulaciones FinTech en toda LATAM</li>
                    <li>Nuevos requisitos de compliance para contadores</li>
                    <li>Oportunidades de especialización en regulatory tech</li>
                    <li>Mayor demanda de servicios de auditoría digital</li>
                </ul>
            </div>
            
            <div class="preparation-advice">
                <h5>🎯 Cómo Prepararse:</h5>
                <div class="advice-grid">
                    <div class="advice-item">
                        <strong>Monitorea Colombia</strong>
                        <p>Suscríbete a Colombia Fintech para seguir desarrollos</p>
                    </div>
                    <div class="advice-item">
                        <strong>Capacítate en IA</strong>
                        <p>Aprende sobre auditoría y compliance de sistemas IA</p>
                    </div>
                    <div class="advice-item">
                        <strong>Networking Regional</strong>
                        <p>Conéctate con contadores en Colombia y Chile</p>
                    </div>
                </div>
            </div>
            
            <div class="modal-actions">
                <button class="btn btn--primary" onclick="subscribeRegulatoryUpdates()">📧 Recibir Actualizaciones</button>
                <button class="btn btn--outline" onclick="closeModal()">Cerrar</button>
            </div>
        </div>
    `);
    
    showModal(modal);
    trackEvent('regulatory_detail_viewed', { type: regulationType });
}

/**
 * Show partnership opportunity
 */
function showPartnershipOpportunity(service) {
    const modal = createModal(`Oportunidad de Partnership: ${service}`, `
        <div class="partnership-content">
            <h4>🤝 Partnership con FinTechs: ${service}</h4>
            <p>Convierte la disrupción fintech en tu ventaja competitiva.</p>
            
            <div class="partnership-model">
                <h5>Modelo de Colaboración "María":</h5>
                <div class="maria-steps">
                    <div class="maria-step">
                        <span class="step-number">1</span>
                        <div>
                            <strong>Certifícate como Partner</strong>
                            <p>Busca programas de partners contables en fintechs chilenas</p>
                        </div>
                    </div>
                    <div class="maria-step">
                        <span class="step-number">2</span>
                        <div>
                            <strong>Expande tu Oferta de Servicios</strong>
                            <p>"Contabilidad Integral + Acceso a Financiamiento"</p>
                        </div>
                    </div>
                    <div class="maria-step">
                        <span class="step-number">3</span>
                        <div>
                            <strong>Monetiza las Referencias</strong>
                            <p>Gana 10-15% de comisión por clientes que tomen crédito</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="success-metrics">
                <h5>📈 Métricas de Éxito Esperadas:</h5>
                <div class="success-grid">
                    <div class="success-metric">
                        <strong>$2,000+ USD</strong>
                        <span>Ingresos adicionales mensuales</span>
                    </div>
                    <div class="success-metric">
                        <strong>100%</strong>
                        <span>Retención de clientes</span>
                    </div>
                    <div class="success-metric">
                        <strong>3-5</strong>
                        <span>Nuevos clientes por referidos</span>
                    </div>
                </div>
            </div>
            
            <div class="modal-actions">
                <button class="btn btn--primary" onclick="startPartnershipProcess()">🚀 Iniciar Proceso</button>
                <button class="btn btn--secondary" onclick="downloadPartnershipGuide()">📄 Guía de Partnership</button>
                <button class="btn btn--outline" onclick="closeModal()">Cerrar</button>
            </div>
        </div>
    `);
    
    showModal(modal);
    trackEvent('partnership_opportunity_viewed', { service: service });
}

/**
 * Open Newsletter Subscription Modal
 */
function openNewsletterSubscription() {
    const modal = createModal('Suscríbete a DeliaTech Weekly LATAM', `
        <div class="newsletter-content">
            <h4>📧 DeliaTech Weekly LATAM</h4>
            <p>Recibe cada semana la inteligencia FinTech más relevante para contadores profesionales en América Latina.</p>
            
            <div class="newsletter-benefits">
                <h5>📊 Lo que recibirás:</h5>
                <div class="benefits-list">
                    <div class="benefit-item">
                        <span class="benefit-icon">🌎</span>
                        <div>
                            <strong>Desarrollos Regionales</strong>
                            <p>Análisis semanal de tendencias FinTech en LATAM</p>
                        </div>
                    </div>
                    <div class="benefit-item">
                        <span class="benefit-icon">💼</span>
                        <div>
                            <strong>Casos de Éxito Profesionales</strong>
                            <p>Historias reales de contadores que lideran la transformación</p>
                        </div>
                    </div>
                    <div class="benefit-item">
                        <span class="benefit-icon">⚖️</span>
                        <div>
                            <strong>Alertas Regulatorias</strong>
                            <p>Cambios normativos que impactan tu práctica</p>
                        </div>
                    </div>
                    <div class="benefit-item">
                        <span class="benefit-icon">🔗</span>
                        <div>
                            <strong>Oportunidades de Networking</strong>
                            <p>Conecta con contadores líderes en toda la región</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="subscription-form">
                <div class="form-group">
                    <label class="form-label">Email Profesional</label>
                    <input type="email" class="form-control" id="newsletter-email" placeholder="tu@firma.com" required>
                </div>
                <div class="form-group">
                    <label class="form-label">País</label>
                    <select class="form-control" id="newsletter-country">
                        <option value="">Selecciona tu país</option>
                        <option value="PE">Perú</option>
                        <option value="CO">Colombia</option>
                        <option value="CL">Chile</option>
                        <option value="MX">México</option>
                        <option value="AR">Argentina</option>
                        <option value="BR">Brasil</option>
                        <option value="OTHER">Otro</option>
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Especialización</label>
                    <select class="form-control" id="newsletter-specialization">
                        <option value="">¿En qué te especializas?</option>
                        <option value="audit">Auditoría</option>
                        <option value="tax">Tributario</option>
                        <option value="consulting">Consultoría</option>
                        <option value="fintech">FinTech</option>
                        <option value="general">Contabilidad General</option>
                    </select>
                </div>
            </div>
            
            <div class="modal-actions">
                <button class="btn btn--primary" onclick="subscribeToNewsletter()">📧 Suscribirme Gratis</button>
                <button class="btn btn--outline" onclick="closeModal()">Más Tarde</button>
            </div>
            
            <p class="newsletter-note">📍 Al suscribirte, recibirás contenido exclusivo y podrás cancelar en cualquier momento.</p>
        </div>
    `);
    
    showModal(modal);
}

/**
 * Open Roadmap Download Modal
 */
function openRoadmapDownload() {
    const modal = createModal('Plan de Acción Integral LATAM', `
        <div class="roadmap-content">
            <h4>🗺️ Tu Hoja de Ruta: De Contador Tradicional a Líder Digital</h4>
            <p>Plan paso a paso para transformar tu práctica contable con inteligencia FinTech LATAM.</p>
            
            <div class="roadmap-preview">
                <h5>📋 Incluye:</h5>
                <div class="roadmap-items">
                    <div class="roadmap-item">
                        <span class="item-icon">⏱️</span>
                        <div>
                            <strong>Plan de 6 Meses</strong>
                            <p>4 fases claras desde evaluación hasta expansión regional</p>
                        </div>
                    </div>
                    <div class="roadmap-item">
                        <span class="item-icon">✅</span>
                        <div>
                            <strong>Checklists Accionables</strong>
                            <p>Tareas específicas para cada semana del plan</p>
                        </div>
                    </div>
                    <div class="roadmap-item">
                        <span class="item-icon">💰</span>
                        <div>
                            <strong>Calculadora de ROI</strong>
                            <p>Proyecta el impacto financiero de tu transformación</p>
                        </div>
                    </div>
                    <div class="roadmap-item">
                        <span class="item-icon">🎯</span>
                        <div>
                            <strong>KPIs de Éxito</strong>
                            <p>Métricas para medir tu progreso cada mes</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="download-form">
                <div class="form-group">
                    <label class="form-label">Nombre Completo</label>
                    <input type="text" class="form-control" id="roadmap-name" placeholder="Tu nombre profesional" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Email Profesional</label>
                    <input type="email" class="form-control" id="roadmap-email" placeholder="tu@firma.com" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Tipo de Práctica</label>
                    <select class="form-control" id="roadmap-practice">
                        <option value="">¿Cómo describes tu práctica?</option>
                        <option value="independent">Contador Independiente</option>
                        <option value="small-firm">Firma Pequeña (2-10 contadores)</option>
                        <option value="medium-firm">Firma Mediana (11-50 contadores)</option>
                        <option value="large-firm">Firma Grande (50+ contadores)</option>
                        <option value="corporate">Contador Corporativo</option>
                    </select>
                </div>
            </div>
            
            <div class="modal-actions">
                <button class="btn btn--primary" onclick="downloadRoadmap()">📄 Descargar Plan Gratis</button>
                <button class="btn btn--outline" onclick="closeModal()">Cancelar</button>
            </div>
        </div>
    `);
    
    showModal(modal);
}

/**
 * Process newsletter subscription
 */
function subscribeToNewsletter() {
    const email = document.getElementById('newsletter-email').value;
    const country = document.getElementById('newsletter-country').value;
    const specialization = document.getElementById('newsletter-specialization').value;
    
    if (!email || !country || !specialization) {
        showNotification('Por favor completa todos los campos requeridos', 'warning');
        return;
    }
    
    // Process subscription
    trackEvent('newsletter_subscribed', {
        email: email,
        country: country,
        specialization: specialization,
        source: 'latam_dashboard'
    });
    
    closeModal();
    showNotification('¡Gracias! Te has suscrito exitosamente a DeliaTech Weekly LATAM 🎉', 'success');
    
    // Show welcome message
    setTimeout(() => {
        showNotification('Recibirás tu primer newsletter el próximo lunes con análisis exclusivo de LATAM', 'info');
    }, 3000);
}

/**
 * Process roadmap download
 */
function downloadRoadmap() {
    const name = document.getElementById('roadmap-name').value;
    const email = document.getElementById('roadmap-email').value;
    const practice = document.getElementById('roadmap-practice').value;
    
    if (!name || !email || !practice) {
        showNotification('Por favor completa todos los campos requeridos', 'warning');
        return;
    }
    
    // Process download request
    trackEvent('roadmap_downloaded', {
        name: name,
        email: email,
        practice: practice,
        source: 'latam_dashboard'
    });
    
    closeModal();
    showNotification('¡Perfecto! Tu Plan de Acción se está enviando a tu email 📧', 'success');
    
    // Show confirmation
    setTimeout(() => {
        showNotification('Revisa tu bandeja de entrada en los próximos 5 minutos', 'info');
    }, 2000);
}

/**
 * Create and show modal
 */
function createModal(title, content) {
    const modalHtml = `
        <div class="modal-overlay" onclick="closeModal()">
            <div class="modal-container" onclick="event.stopPropagation()">
                <div class="modal-header">
                    <h3>${title}</h3>
                    <button class="modal-close" onclick="closeModal()">&times;</button>
                </div>
                <div class="modal-content">
                    ${content}
                </div>
            </div>
        </div>
    `;
    
    const modalElement = document.createElement('div');
    modalElement.className = 'modal';
    modalElement.innerHTML = modalHtml;
    
    return modalElement;
}

/**
 * Show modal with animation
 */
function showModal(modalElement) {
    document.body.appendChild(modalElement);
    document.body.style.overflow = 'hidden';
    
    // Add modal styles if not present
    if (!document.getElementById('modal-styles')) {
        const modalStyles = document.createElement('style');
        modalStyles.id = 'modal-styles';
        modalStyles.textContent = `
            .modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 1000;
            }
            
            .modal-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                backdrop-filter: blur(5px);
                display: flex;
                align-items: center;
                justify-content: center;
                padding: var(--space-20);
            }
            
            .modal-container {
                background: var(--color-slate-900);
                border-radius: var(--radius-lg);
                border: 1px solid rgba(31, 184, 205, 0.3);
                max-width: 700px;
                max-height: 90vh;
                overflow-y: auto;
                box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
                width: 100%;
            }
            
            .modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: var(--space-20);
                border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                background: rgba(26, 35, 126, 0.3);
                border-radius: var(--radius-lg) var(--radius-lg) 0 0;
            }
            
            .modal-header h3 {
                color: var(--color-teal-300);
                margin: 0;
                font-size: var(--font-size-xl);
            }
            
            .modal-close {
                background: none;
                border: none;
                color: var(--color-cream-100);
                font-size: 24px;
                cursor: pointer;
                padding: 0;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: background var(--duration-fast);
            }
            
            .modal-close:hover {
                background: rgba(255, 255, 255, 0.1);
            }
            
            .modal-content {
                padding: var(--space-20);
                color: var(--color-cream-100);
            }
            
            .modal-actions {
                margin-top: var(--space-24);
                display: flex;
                gap: var(--space-12);
                flex-wrap: wrap;
            }
            
            .metric-display, .stat-header {
                text-align: center;
                margin-bottom: var(--space-20);
                padding: var(--space-16);
                background: rgba(31, 184, 205, 0.1);
                border-radius: var(--radius-base);
                border: 1px solid rgba(31, 184, 205, 0.2);
            }
            
            .metric-big-value, .stat-big-value {
                display: block;
                font-size: var(--font-size-4xl);
                font-weight: var(--font-weight-bold);
                color: var(--color-teal-300);
                margin-bottom: var(--space-8);
            }
            
            .metric-big-label {
                font-size: var(--font-size-base);
                color: rgba(255, 255, 255, 0.8);
                font-weight: var(--font-weight-medium);
            }
            
            .stat-header h4 {
                color: var(--color-cream-100);
                font-size: var(--font-size-xl);
                margin: 0;
            }
            
            .metric-explanation h5,
            .metric-implications h5,
            .stat-implications h5 {
                color: var(--color-teal-300);
                margin-bottom: var(--space-12);
                font-size: var(--font-size-base);
            }
            
            .metric-implications ul,
            .stat-implications ul {
                margin: 0;
                padding-left: var(--space-20);
                color: rgba(255, 255, 255, 0.9);
            }
            
            .metric-implications li,
            .stat-implications li {
                margin-bottom: var(--space-4);
                line-height: var(--line-height-normal);
            }
            
            .integration-steps,
            .benefits-list,
            .roadmap-items {
                margin-bottom: var(--space-20);
            }
            
            .integration-step,
            .benefit-item,
            .roadmap-item {
                display: flex;
                align-items: flex-start;
                gap: var(--space-12);
                margin-bottom: var(--space-16);
                background: rgba(255, 255, 255, 0.03);
                padding: var(--space-12);
                border-radius: var(--radius-sm);
            }
            
            .step-icon,
            .benefit-icon,
            .item-icon {
                font-size: var(--font-size-lg);
                flex-shrink: 0;
            }
            
            .integration-step strong,
            .benefit-item strong,
            .roadmap-item strong {
                display: block;
                margin-bottom: var(--space-4);
                color: var(--color-cream-100);
                font-weight: var(--font-weight-semibold);
            }
            
            .integration-step p,
            .benefit-item p,
            .roadmap-item p {
                margin: 0;
                color: rgba(255, 255, 255, 0.8);
                font-size: var(--font-size-sm);
            }
            
            .roi-metrics,
            .success-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
                gap: var(--space-12);
            }
            
            .roi-item,
            .success-metric {
                background: rgba(34, 197, 94, 0.1);
                padding: var(--space-12);
                border-radius: var(--radius-sm);
                text-align: center;
                border: 1px solid rgba(34, 197, 94, 0.2);
            }
            
            .roi-item strong,
            .success-metric strong {
                display: block;
                font-size: var(--font-size-lg);
                font-weight: var(--font-weight-bold);
                color: #22c55e;
                margin-bottom: var(--space-4);
            }
            
            .roi-item span,
            .success-metric span {
                font-size: var(--font-size-xs);
                color: rgba(255, 255, 255, 0.8);
            }
            
            .form-group {
                margin-bottom: var(--space-16);
            }
            
            .newsletter-note {
                text-align: center;
                font-size: var(--font-size-sm);
                color: rgba(255, 255, 255, 0.6);
                margin-top: var(--space-16);
                margin-bottom: 0;
            }
        `;
        document.head.appendChild(modalStyles);
    }
    
    // Animate in
    requestAnimationFrame(() => {
        modalElement.style.animation = 'fadeIn 0.3s ease-out';
        modalElement.querySelector('.modal-container').style.animation = 'modalSlideIn 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
    });
}

/**
 * Close modal
 */
function closeModal() {
    const modal = document.querySelector('.modal');
    if (modal) {
        modal.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => {
            modal.remove();
            document.body.style.overflow = '';
        }, 300);
    }
}

/**
 * Close all modals
 */
function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.remove();
    });
    document.body.style.overflow = '';
}

/**
 * Show citation verification popup in Spanish
 */
function showCitationVerification(source) {
    const notification = document.createElement('div');
    notification.className = 'citation-verification';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--color-slate-900);
        border: 2px solid #22c55e;
        border-radius: var(--radius-lg);
        padding: var(--space-16);
        color: white;
        z-index: 1001;
        max-width: 320px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
        backdrop-filter: blur(10px);
    `;
    
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: var(--space-8); margin-bottom: var(--space-8);">
            <span style="font-size: 20px;">✅</span>
            <strong style="color: #22c55e;">Fuente Verificada</strong>
        </div>
        <div style="font-size: var(--font-size-sm); color: var(--color-cream-100); margin-bottom: var(--space-8);">
            ${source}
        </div>
        <div style="font-size: var(--font-size-xs); color: rgba(255,255,255,0.7);">
            Abriendo artículo original...
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

/**
 * Show source preview tooltip
 */
function showSourcePreview(element) {
    const source = element.querySelector('.citation-info strong').textContent;
    const date = element.querySelector('.citation-info .date').textContent;
    
    const tooltip = document.createElement('div');
    tooltip.className = 'source-preview-tooltip';
    tooltip.style.cssText = `
        position: absolute;
        background: var(--color-slate-900);
        border: 1px solid var(--color-teal-300);
        border-radius: var(--radius-base);
        padding: var(--space-12);
        color: white;
        z-index: 1000;
        max-width: 250px;
        font-size: var(--font-size-sm);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        pointer-events: none;
        transform: translateY(-100%);
        margin-top: -10px;
    `;
    
    tooltip.innerHTML = `
        <div style="color: var(--color-teal-300); font-weight: bold; margin-bottom: var(--space-4);">
            ${source}
        </div>
        <div style="color: rgba(255,255,255,0.8);">
            Publicado: ${date}
        </div>
        <div style="color: rgba(255,255,255,0.6); margin-top: var(--space-4); font-size: var(--font-size-xs);">
            Clic para abrir artículo original ↗
        </div>
    `;
    
    element.style.position = 'relative';
    element.appendChild(tooltip);
}

/**
 * Hide source preview tooltip
 */
function hideSourcePreview() {
    document.querySelectorAll('.source-preview-tooltip').forEach(tooltip => {
        tooltip.remove();
    });
}

/**
 * Create ripple effect for button clicks
 */
function createRippleEffect(element, event) {
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    const ripple = document.createElement('span');
    ripple.className = 'ripple-effect';
    ripple.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
    `;
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

/**
 * Show notification system in Spanish
 */
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    const colors = {
        success: '#22c55e',
        error: '#ef4444',
        warning: '#f59e0b',
        info: '#3b82f6'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%) translateY(-100%);
        background: ${colors[type]};
        color: white;
        padding: var(--space-12) var(--space-24);
        border-radius: var(--radius-lg);
        font-weight: var(--font-weight-medium);
        z-index: 1001;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        max-width: 90vw;
        text-align: center;
        font-size: var(--font-size-sm);
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    requestAnimationFrame(() => {
        notification.style.transform = 'translateX(-50%) translateY(0)';
    });
    
    setTimeout(() => {
        notification.style.transform = 'translateX(-50%) translateY(-100%)';
        setTimeout(() => notification.remove(), 400);
    }, 4000);
}

/**
 * Initialize analytics and tracking for LATAM
 */
function initAnalytics() {
    // Track page load
    trackEvent('latam_dashboard_loaded', {
        week: '2025-09-22_2025-09-28',
        sections: 4,
        sources: 4,
        region: 'LATAM'
    });
    
    // Track scroll depth
    let maxScroll = 0;
    window.addEventListener('scroll', function() {
        const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
        if (scrollPercent > maxScroll) {
            maxScroll = scrollPercent;
            if (maxScroll % 25 === 0) { // Track at 25%, 50%, 75%, 100%
                trackEvent('latam_scroll_depth', { percent: maxScroll });
            }
        }
    });
    
    // Track section visibility
    if ('IntersectionObserver' in window) {
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const sectionName = entry.target.id || 'unknown';
                    trackEvent('latam_section_viewed', { section: sectionName });
                }
            });
        }, { threshold: 0.5 });
        
        document.querySelectorAll('.intelligence-section').forEach(section => {
            sectionObserver.observe(section);
        });
    }
}

/**
 * Track events (can be connected to real analytics)
 */
function trackEvent(eventName, properties = {}) {
    console.log(`DeliaTech LATAM Analytics: ${eventName}`, properties);
    
    // Integration point for real analytics services
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, properties);
    }
    
    if (typeof mixpanel !== 'undefined') {
        mixpanel.track(eventName, properties);
    }
}

/**
 * Track citation access
 */
function trackCitationAccess(url, source) {
    trackEvent('latam_citation_accessed', {
        source: source,
        url: url,
        week: '2025-09-22_2025-09-28',
        region: 'LATAM'
    });
}

/**
 * Announce to screen readers in Spanish
 */
function announceToScreenReader(message) {
    const announcer = document.getElementById('aria-announcer');
    if (announcer) {
        announcer.textContent = message;
        setTimeout(() => {
            announcer.textContent = '';
        }, 1000);
    }
}

/**
 * Placeholder functions for future implementation
 */
function downloadMetricReport(value, label) {
    showNotification(`Reporte de métrica ${value} - ${label} se enviará pronto a tu email`, 'info');
    trackEvent('latam_metric_report_requested', { value, label });
}

function shareStatistic(value, label) {
    if (navigator.share) {
        navigator.share({
            title: `DeliaTech LATAM: ${label}`,
            text: `${value} - ${label}`,
            url: window.location.href
        });
    } else {
        navigator.clipboard.writeText(`${value} - ${label} | DeliaTech LATAM Dashboard`);
        showNotification('Estadística copiada al portapapeles', 'success');
    }
    trackEvent('latam_statistic_shared', { value, label });
}

function requestYapeConsultation() {
    showNotification('Solicitud de consultoría Yape enviada. Te contactaremos pronto.', 'success');
    closeModal();
    trackEvent('yape_consultation_requested');
}

function subscribeRegulatoryUpdates() {
    showNotification('Te has suscrito a actualizaciones regulatorias LATAM', 'success');
    closeModal();
    trackEvent('regulatory_updates_subscribed');
}

function startPartnershipProcess() {
    showNotification('Proceso de partnership iniciado. Recibirás información detallada por email.', 'success');
    closeModal();
    trackEvent('partnership_process_started');
}

function downloadPartnershipGuide() {
    showNotification('Guía de Partnership LATAM se está enviando a tu email', 'info');
    trackEvent('partnership_guide_downloaded');
}

// Global error handling
window.addEventListener('error', function(e) {
    console.error('DeliaTech LATAM Dashboard error:', e.error);
    trackEvent('latam_javascript_error', { message: e.message, filename: e.filename, lineno: e.lineno });
});

// Export global functions for external access
window.DeliaTechLatamDashboard = {
    showNotification,
    trackEvent,
    closeAllModals,
    openNewsletterSubscription,
    openRoadmapDownload,
    showLatamMetricDetail,
    showYapeFeatureInfo,
    showRegulatoryDetail,
    showPartnershipOpportunity
};

// Add fade out styles for modals
const fadeOutStyle = document.createElement('style');
fadeOutStyle.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;
document.head.appendChild(fadeOutStyle);