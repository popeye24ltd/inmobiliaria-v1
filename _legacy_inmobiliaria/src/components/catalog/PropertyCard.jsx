import React from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { MapPin, BedDouble, Bath, Maximize, Eye, Sparkles, Heart } from "lucide-react";
import { toggleFavorite } from "../../store/authSlice";
import styles from "./PropertyCard.module.css";

export const PropertyCard = ({ property, onOpen3DModal }) => {
  const dispatch = useDispatch();
  const { currentUser, favorites } = useSelector((state) => state.auth);
  const isFavorite = favorites.includes(property.id);
  const isClient = currentUser?.role === "client";

  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={property.thumbnail} alt={property.title} className={styles.image} />
        
        {property.has360 && (
          <div className={styles.badge360}>
            <Sparkles size={14} /> 360° VR
          </div>
        )}

        {isClient && (
          <button
            type="button"
            className={styles.favBtn}
            onClick={() => dispatch(toggleFavorite(property.id))}
            title={isFavorite ? "Quitar de favoritos" : "Guardar en favoritos"}
          >
            <Heart
              size={18}
              fill={isFavorite ? "#ef4444" : "none"}
              color={isFavorite ? "#ef4444" : "white"}
            />
          </button>
        )}

        <div className={styles.priceBadge}>
          ${property.price.toLocaleString()} {property.currency}
        </div>
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{property.title}</h3>
        <p className={styles.location}>
          <MapPin size={15} /> {property.zone}, {property.city}
        </p>

        <div className={styles.features}>
          <span className={styles.featureItem}>
            <BedDouble size={16} /> {property.bedrooms} Rec.
          </span>
          <span className={styles.featureItem}>
            <Bath size={16} /> {property.bathrooms} Baños
          </span>
          <span className={styles.featureItem}>
            <Maximize size={16} /> {property.area} m²
          </span>
        </div>

        <div className={styles.btnActions}>
          <Link to={`/property/${property.id}`} className={styles.btnDetail}>
            Ver Ficha
          </Link>
          {property.has360 ? (
            <button
              type="button"
              className={styles.btnTour}
              onClick={() => onOpen3DModal(property.id)}
            >
              <Eye size={15} /> Tour 360°
            </button>
          ) : (
            <Link to={`/property/${property.id}`} className={styles.btnDetail}>
              Consultar
            </Link>
          )}
        </div>
      </div>
    </article>
  );
};

export default PropertyCard;
