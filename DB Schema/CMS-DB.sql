DROP TABLE IF EXISTS `blogarticlecategory`;
CREATE TABLE `blogarticlecategory` (
  `BlogArticleId` int NOT NULL,
  `CategoryId` int NOT NULL,
  PRIMARY KEY (`BlogArticleId`,`CategoryId`),
  KEY `IX_BlogArticleCategory_CategoryId` (`CategoryId`),
  CONSTRAINT `FK_BlogArticleCategory_BlogArticles_BlogArticleId` FOREIGN KEY (`BlogArticleId`) REFERENCES `blogarticles` (`Id`) ON DELETE CASCADE,
  CONSTRAINT `FK_BlogArticleCategory_Categories_CategoryId` FOREIGN KEY (`CategoryId`) REFERENCES `categories` (`Id`) ON DELETE CASCADE
);
DROP TABLE IF EXISTS `blogarticles`;
CREATE TABLE `blogarticles` (
  `Id` int NOT NULL AUTO_INCREMENT,
  `Title` varchar(255) NOT NULL,
  `Slug` varchar(255) NOT NULL,
  `ContentMarkdown` text,
  `AuthorId` int DEFAULT NULL,
  `PublishDate` datetime DEFAULT NULL,
  `IsPublished` tinyint(1) DEFAULT '0',
  `MetaTitle` varchar(255) DEFAULT NULL,
  `MetaDescription` varchar(255) DEFAULT NULL,
  `CreatedDate` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `ModifiedDate` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`Id`),
  UNIQUE KEY `Slug` (`Slug`),
  KEY `AuthorId` (`AuthorId`),
  CONSTRAINT `blogarticles_ibfk_1` FOREIGN KEY (`AuthorId`) REFERENCES `users` (`Id`) ON DELETE SET NULL
);
DROP TABLE IF EXISTS `categories`;
CREATE TABLE `categories` (
  `Id` int NOT NULL AUTO_INCREMENT,
  `Name` varchar(100) NOT NULL,
  `Slug` varchar(100) NOT NULL,
  `CreatedDate` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `ModifiedDate` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`Id`),
  UNIQUE KEY `UK_Categories_Slug` (`Slug`)
);
DROP TABLE IF EXISTS `contactsubmissions`;
CREATE TABLE `contactsubmissions` (
  `Id` int NOT NULL AUTO_INCREMENT,
  `Name` varchar(255) NOT NULL,
  `Email` varchar(255) NOT NULL,
  `Subject` varchar(255) DEFAULT NULL,
  `Message` text NOT NULL,
  `IsRead` tinyint(1) DEFAULT '0',
  `SubmittedDate` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `CreatedDate` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `ModifiedDate` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`Id`)
);
DROP TABLE IF EXISTS `contentpages`;
CREATE TABLE `contentpages` (
  `Id` int NOT NULL AUTO_INCREMENT,
  `PageName` varchar(100) NOT NULL,
  `ContentMarkdown` text,
  `CreatedDate` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `ModifiedDate` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`Id`),
  UNIQUE KEY `PageName` (`PageName`)
);
DROP TABLE IF EXISTS `faqs`;
CREATE TABLE `faqs` (
  `Id` int NOT NULL AUTO_INCREMENT,
  `Question` varchar(255) NOT NULL,
  `AnswerMarkdown` text,
  `Category` varchar(100) DEFAULT NULL,
  `CreatedDate` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `ModifiedDate` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`Id`)
);
DROP TABLE IF EXISTS `mediaassets`;
CREATE TABLE `mediaassets` (
  `Id` int NOT NULL AUTO_INCREMENT,
  `FileName` varchar(255) NOT NULL,
  `Url` varchar(255) NOT NULL,
  `AltText` varchar(255) DEFAULT NULL,
  `CreatedDate` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `ModifiedDate` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`Id`)
);
DROP TABLE IF EXISTS `products`;
CREATE TABLE `products` (
  `Id` int NOT NULL AUTO_INCREMENT,
  `Name` varchar(255) NOT NULL,
  `Tagline` varchar(255) DEFAULT NULL,
  `MarketingDescriptionMarkdown` text,
  `FeaturesList` json DEFAULT NULL,
  `CodeCanyonUrl` varchar(255) DEFAULT NULL,
  `LiveDemoUrl` varchar(255) DEFAULT NULL,
  `IsPublished` tinyint(1) DEFAULT '0',
  `MetaTitle` varchar(255) DEFAULT NULL,
  `MetaDescription` varchar(255) DEFAULT NULL,
  `CreatedDate` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `ModifiedDate` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`Id`)
);
DROP TABLE IF EXISTS `releasenotes`;
CREATE TABLE `releasenotes` (
  `Id` int NOT NULL AUTO_INCREMENT,
  `ProductId` int DEFAULT NULL,
  `Version` varchar(50) NOT NULL,
  `NotesMarkdown` text,
  `ReleaseDate` datetime NOT NULL,
  `IsPublished` tinyint(1) DEFAULT '0',
  `CreatedDate` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `ModifiedDate` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`Id`),
  KEY `ProductId` (`ProductId`),
  CONSTRAINT `releasenotes_ibfk_1` FOREIGN KEY (`ProductId`) REFERENCES `products` (`Id`) ON DELETE CASCADE
);
DROP TABLE IF EXISTS `testimonials`;
CREATE TABLE `testimonials` (
  `Id` int NOT NULL AUTO_INCREMENT,
  `ProductId` int DEFAULT NULL,
  `CustomerName` varchar(255) NOT NULL,
  `Quote` text NOT NULL,
  `IsFeatured` tinyint(1) DEFAULT '0',
  `CreatedDate` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `ModifiedDate` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`Id`),
  KEY `ProductId` (`ProductId`),
  CONSTRAINT `testimonials_ibfk_1` FOREIGN KEY (`ProductId`) REFERENCES `products` (`Id`) ON DELETE SET NULL
);
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `Id` int NOT NULL AUTO_INCREMENT,
  `Username` varchar(255) NOT NULL,
  `PasswordHash` varchar(255) NOT NULL,
  `Role` varchar(50) NOT NULL,
  `CreatedDate` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `ModifiedDate` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`Id`),
  UNIQUE KEY `Username` (`Username`)
);
DROP PROCEDURE IF EXISTS `sp_BlogArticle_AddCategory`;
DELIMITER ;;
CREATE PROCEDURE `sp_BlogArticle_AddCategory`(IN p_BlogArticleId INT, IN p_CategoryId INT)
BEGIN
    INSERT INTO BlogArticleCategory (BlogArticleId, CategoryId) VALUES (p_BlogArticleId, p_CategoryId);
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_BlogArticle_ClearCategories`;
DELIMITER ;;
CREATE PROCEDURE `sp_BlogArticle_ClearCategories`(IN p_BlogArticleId INT)
BEGIN
    DELETE FROM BlogArticleCategory WHERE BlogArticleId = p_BlogArticleId;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_BlogArticle_Create`;
DELIMITER ;;
CREATE PROCEDURE `sp_BlogArticle_Create`(IN p_Title VARCHAR(255), IN p_Slug VARCHAR(255), IN p_ContentMarkdown TEXT, IN p_AuthorId INT, IN p_PublishDate DATETIME, IN p_IsPublished BOOLEAN, IN p_MetaTitle VARCHAR(255), IN p_MetaDescription VARCHAR(255))
BEGIN
    INSERT INTO BlogArticles (Title, Slug, ContentMarkdown, AuthorId, PublishDate, IsPublished, MetaTitle, MetaDescription) 
    VALUES (p_Title, p_Slug, p_ContentMarkdown, p_AuthorId, p_PublishDate, p_IsPublished, p_MetaTitle, p_MetaDescription);
    SELECT LAST_INSERT_ID();
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_BlogArticle_Delete`;
DELIMITER ;;
CREATE PROCEDURE `sp_BlogArticle_Delete`(IN p_Id INT)
BEGIN
    DELETE FROM BlogArticles WHERE Id = p_Id;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_BlogArticle_GetAll`;
DELIMITER ;;
CREATE PROCEDURE `sp_BlogArticle_GetAll`(IN p_PageNumber INT, IN p_PageSize INT, IN p_SearchQuery VARCHAR(255))
BEGIN
    DECLARE v_offset INT;
    DECLARE search_condition TEXT;
    
    SET v_offset = (p_PageNumber - 1) * p_PageSize;
    SET search_condition = IF(p_SearchQuery IS NULL OR p_SearchQuery = '', 
        '1=1', 
        CONCAT('Title LIKE ''%', p_SearchQuery, '%'' OR ContentMarkdown LIKE ''%', p_SearchQuery, '%''')
    );
    SET @count_sql = CONCAT('SELECT COUNT(*) FROM BlogArticles WHERE ', search_condition);
    PREPARE stmt1 FROM @count_sql;
    EXECUTE stmt1;
    DEALLOCATE PREPARE stmt1;
    SET @data_sql = CONCAT('SELECT * FROM BlogArticles WHERE ', search_condition, ' ORDER BY PublishDate DESC LIMIT ', p_PageSize, ' OFFSET ', v_offset);
    PREPARE stmt2 FROM @data_sql;
    EXECUTE stmt2;
    DEALLOCATE PREPARE stmt2;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_BlogArticle_GetAll_Public`;
DELIMITER ;;
CREATE PROCEDURE `sp_BlogArticle_GetAll_Public`(IN p_PageNumber INT, IN p_PageSize INT)
BEGIN
    DECLARE v_offset INT; SET v_offset = (p_PageNumber - 1) * p_PageSize;
    SELECT COUNT(*) FROM BlogArticles WHERE IsPublished = TRUE;
    SELECT * FROM BlogArticles WHERE IsPublished = TRUE ORDER BY PublishDate DESC LIMIT p_PageSize OFFSET v_offset;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_BlogArticle_GetById`;
DELIMITER ;;
CREATE PROCEDURE `sp_BlogArticle_GetById`(IN p_Id INT)
BEGIN
    SELECT * FROM BlogArticles WHERE Id = p_Id;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_BlogArticle_GetBySlug`;
DELIMITER ;;
CREATE PROCEDURE `sp_BlogArticle_GetBySlug`(IN p_Slug VARCHAR(255))
BEGIN SELECT * FROM BlogArticles WHERE Slug = p_Slug; END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_BlogArticle_GetCategories`;
DELIMITER ;;
CREATE PROCEDURE `sp_BlogArticle_GetCategories`(IN p_BlogArticleId INT)
BEGIN
    SELECT c.* FROM Categories c
    INNER JOIN BlogArticleCategory bac ON c.Id = bac.CategoryId
    WHERE bac.BlogArticleId = p_BlogArticleId;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_BlogArticle_GetCount`;
DELIMITER ;;
CREATE PROCEDURE `sp_BlogArticle_GetCount`()
BEGIN
    SELECT COUNT(*) FROM BlogArticles;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_BlogArticle_GetPublishedSlugs`;
DELIMITER ;;
CREATE PROCEDURE `sp_BlogArticle_GetPublishedSlugs`()
BEGIN
    SELECT Slug FROM BlogArticles WHERE IsPublished = TRUE ORDER BY PublishDate DESC;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_BlogArticle_GetRecentDrafts`;
DELIMITER ;;
CREATE PROCEDURE `sp_BlogArticle_GetRecentDrafts`(IN p_Limit INT)
BEGIN
    SELECT Id, Title, ModifiedDate FROM BlogArticles WHERE IsPublished = FALSE ORDER BY ModifiedDate DESC LIMIT p_Limit;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_BlogArticle_IsSlugTaken`;
DELIMITER ;;
CREATE PROCEDURE `sp_BlogArticle_IsSlugTaken`(IN p_Slug VARCHAR(255), IN p_CurrentId INT)
BEGIN
    SELECT COUNT(*) FROM BlogArticles WHERE Slug = p_Slug AND Id != p_CurrentId;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_BlogArticle_Update`;
DELIMITER ;;
CREATE PROCEDURE `sp_BlogArticle_Update`(IN p_Id INT, IN p_Title VARCHAR(255), IN p_Slug VARCHAR(255), IN p_ContentMarkdown TEXT, IN p_AuthorId INT, IN p_PublishDate DATETIME, IN p_IsPublished BOOLEAN, IN p_MetaTitle VARCHAR(255), IN p_MetaDescription VARCHAR(255))
BEGIN
    UPDATE BlogArticles SET Title = p_Title, Slug = p_Slug, ContentMarkdown = p_ContentMarkdown, AuthorId = p_AuthorId, PublishDate = p_PublishDate, IsPublished = p_IsPublished, MetaTitle = p_MetaTitle, MetaDescription = p_MetaDescription, ModifiedDate = NOW() WHERE Id = p_Id;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_Category_Create`;
DELIMITER ;;
CREATE PROCEDURE `sp_Category_Create`(IN p_Name VARCHAR(100), IN p_Slug VARCHAR(100))
BEGIN
    INSERT INTO Categories (Name, Slug) VALUES (p_Name, p_Slug);
    SELECT LAST_INSERT_ID();
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_Category_Delete`;
DELIMITER ;;
CREATE PROCEDURE `sp_Category_Delete`(IN p_Id INT)
BEGIN
    DELETE FROM Categories WHERE Id = p_Id;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_Category_GetAll`;
DELIMITER ;;
CREATE PROCEDURE `sp_Category_GetAll`()
BEGIN
    SELECT * FROM Categories ORDER BY Name;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_Category_GetById`;
DELIMITER ;;
CREATE PROCEDURE `sp_Category_GetById`(IN p_Id INT)
BEGIN
    SELECT * FROM Categories WHERE Id = p_Id;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_Category_Update`;
DELIMITER ;;
CREATE PROCEDURE `sp_Category_Update`(IN p_Id INT, IN p_Name VARCHAR(100), IN p_Slug VARCHAR(100))
BEGIN
    UPDATE Categories SET Name = p_Name, Slug = p_Slug, ModifiedDate = NOW() WHERE Id = p_Id;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_ContactSubmission_Create`;
DELIMITER ;;
CREATE PROCEDURE `sp_ContactSubmission_Create`(
    IN p_Name VARCHAR(255), IN p_Email VARCHAR(255), IN p_Subject VARCHAR(255), IN p_Message TEXT
)
BEGIN
    INSERT INTO ContactSubmissions (Name, Email, Subject, Message) 
    VALUES (p_Name, p_Email, p_Subject, p_Message);
    SELECT LAST_INSERT_ID();
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_ContactSubmission_Delete`;
DELIMITER ;;
CREATE PROCEDURE `sp_ContactSubmission_Delete`(IN p_Id INT)
BEGIN
    DELETE FROM ContactSubmissions WHERE Id = p_Id;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_ContactSubmission_GetAll`;
DELIMITER ;;
CREATE PROCEDURE `sp_ContactSubmission_GetAll`(IN p_PageNumber INT, IN p_PageSize INT, IN p_SearchQuery VARCHAR(255))
BEGIN
    DECLARE v_offset INT;
    DECLARE search_condition TEXT;
    
    SET v_offset = (p_PageNumber - 1) * p_PageSize;
    SET search_condition = IF(p_SearchQuery IS NULL OR p_SearchQuery = '', 
        '1=1', 
        CONCAT('Name LIKE ''%', p_SearchQuery, '%'' OR Email LIKE ''%', p_SearchQuery, '%'' OR Subject LIKE ''%', p_SearchQuery, '%''')
    );
    SET @count_sql = CONCAT('SELECT COUNT(*) FROM ContactSubmissions WHERE ', search_condition);
    PREPARE stmt1 FROM @count_sql;
    EXECUTE stmt1;
    DEALLOCATE PREPARE stmt1;
    SET @data_sql = CONCAT('SELECT * FROM ContactSubmissions WHERE ', search_condition, ' ORDER BY SubmittedDate DESC LIMIT ', p_PageSize, ' OFFSET ', v_offset);
    PREPARE stmt2 FROM @data_sql;
    EXECUTE stmt2;
    DEALLOCATE PREPARE stmt2;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_ContactSubmission_GetById`;
DELIMITER ;;
CREATE PROCEDURE `sp_ContactSubmission_GetById`(IN p_Id INT)
BEGIN
    SELECT * FROM ContactSubmissions WHERE Id = p_Id;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_ContactSubmission_GetRecentUnread`;
DELIMITER ;;
CREATE PROCEDURE `sp_ContactSubmission_GetRecentUnread`(IN p_Limit INT)
BEGIN
    SELECT Id, Name, Subject, SubmittedDate FROM ContactSubmissions WHERE IsRead = FALSE ORDER BY SubmittedDate DESC LIMIT p_Limit;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_ContactSubmission_GetUnreadCount`;
DELIMITER ;;
CREATE PROCEDURE `sp_ContactSubmission_GetUnreadCount`()
BEGIN
    SELECT COUNT(*) FROM ContactSubmissions WHERE IsRead = 0;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_ContactSubmission_MarkAsRead`;
DELIMITER ;;
CREATE PROCEDURE `sp_ContactSubmission_MarkAsRead`(IN p_Id INT)
BEGIN
    UPDATE ContactSubmissions SET IsRead = 1 WHERE Id = p_Id;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_ContentPage_Create`;
DELIMITER ;;
CREATE PROCEDURE `sp_ContentPage_Create`(IN p_PageName VARCHAR(100), IN p_ContentMarkdown TEXT)
BEGIN
    INSERT INTO ContentPages (PageName, ContentMarkdown) VALUES (p_PageName, p_ContentMarkdown);
    SELECT LAST_INSERT_ID();
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_ContentPage_Delete`;
DELIMITER ;;
CREATE PROCEDURE `sp_ContentPage_Delete`(IN p_Id INT)
BEGIN DELETE FROM ContentPages WHERE Id = p_Id; END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_ContentPage_GetAll`;
DELIMITER ;;
CREATE PROCEDURE `sp_ContentPage_GetAll`(IN p_PageNumber INT, IN p_PageSize INT, IN p_SearchQuery VARCHAR(255))
BEGIN
    DECLARE v_offset INT;
    DECLARE search_condition TEXT;
    
    SET v_offset = (p_PageNumber - 1) * p_PageSize;
    SET search_condition = IF(p_SearchQuery IS NULL OR p_SearchQuery = '', 
        '1=1', 
        CONCAT('PageName LIKE ''%', p_SearchQuery, '%''')
    );
    SET @count_sql = CONCAT('SELECT COUNT(*) FROM ContentPages WHERE ', search_condition);
    PREPARE stmt1 FROM @count_sql;
    EXECUTE stmt1;
    DEALLOCATE PREPARE stmt1;
    SET @data_sql = CONCAT('SELECT * FROM ContentPages WHERE ', search_condition, ' ORDER BY PageName ASC LIMIT ', p_PageSize, ' OFFSET ', v_offset);
    PREPARE stmt2 FROM @data_sql;
    EXECUTE stmt2;
    DEALLOCATE PREPARE stmt2;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_ContentPage_GetAllNames`;
DELIMITER ;;
CREATE PROCEDURE `sp_ContentPage_GetAllNames`()
BEGIN
    SELECT PageName FROM ContentPages ORDER BY PageName ASC;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_ContentPage_GetById`;
DELIMITER ;;
CREATE PROCEDURE `sp_ContentPage_GetById`(IN p_Id INT)
BEGIN SELECT * FROM ContentPages WHERE Id = p_Id; END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_ContentPage_GetByName`;
DELIMITER ;;
CREATE PROCEDURE `sp_ContentPage_GetByName`(IN p_PageName VARCHAR(100))
BEGIN SELECT * FROM ContentPages WHERE PageName = p_PageName; END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_ContentPage_Update`;
DELIMITER ;;
CREATE PROCEDURE `sp_ContentPage_Update`(IN p_Id INT, IN p_PageName VARCHAR(100), IN p_ContentMarkdown TEXT)
BEGIN
    UPDATE ContentPages SET PageName = p_PageName, ContentMarkdown = p_ContentMarkdown, ModifiedDate = NOW() WHERE Id = p_Id;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_FAQ_Create`;
DELIMITER ;;
CREATE PROCEDURE `sp_FAQ_Create`(IN p_Question VARCHAR(255), IN p_AnswerMarkdown TEXT, IN p_Category VARCHAR(100))
BEGIN
    INSERT INTO FAQs (Question, AnswerMarkdown, Category) VALUES (p_Question, p_AnswerMarkdown, p_Category);
    SELECT LAST_INSERT_ID();
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_FAQ_Delete`;
DELIMITER ;;
CREATE PROCEDURE `sp_FAQ_Delete`(IN p_Id INT)
BEGIN DELETE FROM FAQs WHERE Id = p_Id; END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_FAQ_GetAll`;
DELIMITER ;;
CREATE PROCEDURE `sp_FAQ_GetAll`(IN p_PageNumber INT, IN p_PageSize INT, IN p_SearchQuery VARCHAR(255))
BEGIN
    DECLARE v_offset INT;
    DECLARE search_condition TEXT;
    
    SET v_offset = (p_PageNumber - 1) * p_PageSize;
    SET search_condition = IF(p_SearchQuery IS NULL OR p_SearchQuery = '', 
        '1=1', 
        CONCAT('Question LIKE ''%', p_SearchQuery, '%'' OR AnswerMarkdown LIKE ''%', p_SearchQuery, '%'' OR Category LIKE ''%', p_SearchQuery, '%''')
    );
    SET @count_sql = CONCAT('SELECT COUNT(*) FROM FAQs WHERE ', search_condition);
    PREPARE stmt1 FROM @count_sql;
    EXECUTE stmt1;
    DEALLOCATE PREPARE stmt1;
    SET @data_sql = CONCAT('SELECT * FROM FAQs WHERE ', search_condition, ' ORDER BY Category, Question ASC LIMIT ', p_PageSize, ' OFFSET ', v_offset);
    PREPARE stmt2 FROM @data_sql;
    EXECUTE stmt2;
    DEALLOCATE PREPARE stmt2;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_FAQ_GetAll_Public`;
DELIMITER ;;
CREATE PROCEDURE `sp_FAQ_GetAll_Public`()
BEGIN
    SELECT * FROM FAQs ORDER BY Id;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_FAQ_GetById`;
DELIMITER ;;
CREATE PROCEDURE `sp_FAQ_GetById`(IN p_Id INT)
BEGIN SELECT * FROM FAQs WHERE Id = p_Id; END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_FAQ_Update`;
DELIMITER ;;
CREATE PROCEDURE `sp_FAQ_Update`(IN p_Id INT, IN p_Question VARCHAR(255), IN p_AnswerMarkdown TEXT, IN p_Category VARCHAR(100))
BEGIN
    UPDATE FAQs SET Question = p_Question, AnswerMarkdown = p_AnswerMarkdown, Category = p_Category, ModifiedDate = NOW() WHERE Id = p_Id;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_MediaAsset_Create`;
DELIMITER ;;
CREATE PROCEDURE `sp_MediaAsset_Create`(IN p_FileName VARCHAR(255), IN p_Url VARCHAR(255), IN p_AltText VARCHAR(255))
BEGIN
    INSERT INTO MediaAssets (FileName, Url, AltText) VALUES (p_FileName, p_Url, p_AltText);
    SELECT LAST_INSERT_ID();
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_MediaAsset_Delete`;
DELIMITER ;;
CREATE PROCEDURE `sp_MediaAsset_Delete`(IN p_Id INT)
BEGIN DELETE FROM MediaAssets WHERE Id = p_Id; END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_MediaAsset_GetAll`;
DELIMITER ;;
CREATE PROCEDURE `sp_MediaAsset_GetAll`(IN p_PageNumber INT, IN p_PageSize INT, IN p_SearchQuery VARCHAR(255))
BEGIN
    DECLARE v_offset INT;
    DECLARE search_condition TEXT;
    
    SET v_offset = (p_PageNumber - 1) * p_PageSize;
    SET search_condition = IF(p_SearchQuery IS NULL OR p_SearchQuery = '', 
        '1=1', 
        CONCAT('FileName LIKE ''%', p_SearchQuery, '%'' OR AltText LIKE ''%', p_SearchQuery, '%''')
    );
    SET @count_sql = CONCAT('SELECT COUNT(*) FROM MediaAssets WHERE ', search_condition);
    PREPARE stmt1 FROM @count_sql;
    EXECUTE stmt1;
    DEALLOCATE PREPARE stmt1;
    SET @data_sql = CONCAT('SELECT * FROM MediaAssets WHERE ', search_condition, ' ORDER BY FileName ASC LIMIT ', p_PageSize, ' OFFSET ', v_offset);
    PREPARE stmt2 FROM @data_sql;
    EXECUTE stmt2;
    DEALLOCATE PREPARE stmt2;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_MediaAsset_GetById`;
DELIMITER ;;
CREATE PROCEDURE `sp_MediaAsset_GetById`(IN p_Id INT)
BEGIN SELECT * FROM MediaAssets WHERE Id = p_Id; END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_MediaAsset_Update`;
DELIMITER ;;
CREATE PROCEDURE `sp_MediaAsset_Update`(IN p_Id INT, IN p_FileName VARCHAR(255), IN p_Url VARCHAR(255), IN p_AltText VARCHAR(255))
BEGIN
    UPDATE MediaAssets SET FileName = p_FileName, Url = p_Url, AltText = p_AltText, ModifiedDate = NOW() WHERE Id = p_Id;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_Product_Create`;
DELIMITER ;;
CREATE PROCEDURE `sp_Product_Create`(
    IN p_Name VARCHAR(255),
    IN p_Tagline VARCHAR(255),
    IN p_MarketingDescriptionMarkdown TEXT,
    IN p_FeaturesList JSON,
    IN p_CodeCanyonUrl VARCHAR(255),
    IN p_LiveDemoUrl VARCHAR(255),
    IN p_IsPublished BOOLEAN,
    IN p_MetaTitle VARCHAR(255),
    IN p_MetaDescription VARCHAR(255)
)
BEGIN
    INSERT INTO Products (
        Name, Tagline, MarketingDescriptionMarkdown, FeaturesList, 
        CodeCanyonUrl, LiveDemoUrl, IsPublished, MetaTitle, MetaDescription
    ) VALUES (
        p_Name, p_Tagline, p_MarketingDescriptionMarkdown, p_FeaturesList,
        p_CodeCanyonUrl, p_LiveDemoUrl, p_IsPublished, p_MetaTitle, p_MetaDescription
    );
    SELECT LAST_INSERT_ID();
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_Product_Delete`;
DELIMITER ;;
CREATE PROCEDURE `sp_Product_Delete`(IN p_Id INT)
BEGIN
    DELETE FROM Products WHERE Id = p_Id;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_Product_GetAll`;
DELIMITER ;;
CREATE PROCEDURE `sp_Product_GetAll`(IN p_PageNumber INT, IN p_PageSize INT, IN p_SearchQuery VARCHAR(255))
BEGIN
    DECLARE v_offset INT;
    DECLARE search_condition TEXT;
    
    SET v_offset = (p_PageNumber - 1) * p_PageSize;
    SET search_condition = IF(p_SearchQuery IS NULL OR p_SearchQuery = '', 
        '1=1', 
        CONCAT('Name LIKE ''%', p_SearchQuery, '%'' OR Tagline LIKE ''%', p_SearchQuery, '%''')
    );
    SET @count_sql = CONCAT('SELECT COUNT(*) FROM Products WHERE ', search_condition);
    PREPARE stmt1 FROM @count_sql;
    EXECUTE stmt1;
    DEALLOCATE PREPARE stmt1;
    SET @data_sql = CONCAT('SELECT * FROM Products WHERE ', search_condition, ' ORDER BY Name ASC LIMIT ', p_PageSize, ' OFFSET ', v_offset);
    PREPARE stmt2 FROM @data_sql;
    EXECUTE stmt2;
    DEALLOCATE PREPARE stmt2;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_Product_GetAll_Simple`;
DELIMITER ;;
CREATE PROCEDURE `sp_Product_GetAll_Simple`()
BEGIN
    SELECT Id, Name FROM Products ORDER BY Name ASC;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_Product_GetById`;
DELIMITER ;;
CREATE PROCEDURE `sp_Product_GetById`(IN p_Id INT)
BEGIN
    SELECT * FROM Products WHERE Id = p_Id;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_Product_GetCount`;
DELIMITER ;;
CREATE PROCEDURE `sp_Product_GetCount`()
BEGIN
    SELECT COUNT(*) FROM Products;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_Product_GetFeatured`;
DELIMITER ;;
CREATE PROCEDURE `sp_Product_GetFeatured`()
BEGIN
    SELECT * FROM Products 
    WHERE IsPublished = TRUE 
    ORDER BY ModifiedDate DESC 
    LIMIT 3;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_Product_GetPublished`;
DELIMITER ;;
CREATE PROCEDURE `sp_Product_GetPublished`()
BEGIN
    SELECT * FROM Products WHERE IsPublished = TRUE;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_Product_Update`;
DELIMITER ;;
CREATE PROCEDURE `sp_Product_Update`(IN p_Id INT, IN p_Name VARCHAR(255), IN p_Tagline VARCHAR(255), IN p_MarketingDescriptionMarkdown TEXT, IN p_FeaturesList JSON, IN p_CodeCanyonUrl VARCHAR(255), IN p_LiveDemoUrl VARCHAR(255), IN p_IsPublished BOOLEAN, IN p_MetaTitle VARCHAR(255), IN p_MetaDescription VARCHAR(255))
BEGIN
    UPDATE Products SET Name = p_Name, Tagline = p_Tagline, MarketingDescriptionMarkdown = p_MarketingDescriptionMarkdown, FeaturesList = p_FeaturesList, CodeCanyonUrl = p_CodeCanyonUrl, LiveDemoUrl = p_LiveDemoUrl, IsPublished = p_IsPublished, MetaTitle = p_MetaTitle, MetaDescription = p_MetaDescription, ModifiedDate = NOW() WHERE Id = p_Id;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_Public_GetArticlesByCategorySlug`;
DELIMITER ;;
CREATE PROCEDURE `sp_Public_GetArticlesByCategorySlug`(IN p_CategorySlug VARCHAR(100))
BEGIN
    SELECT ba.* 
    FROM BlogArticles ba
    INNER JOIN BlogArticleCategory bac ON ba.Id = bac.BlogArticleId
    INNER JOIN Categories c ON bac.CategoryId = c.Id
    WHERE c.Slug = p_CategorySlug AND ba.IsPublished = TRUE
    ORDER BY ba.PublishDate DESC;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_ReleaseNote_Create`;
DELIMITER ;;
CREATE PROCEDURE `sp_ReleaseNote_Create`(IN p_ProductId INT, IN p_Version VARCHAR(50), IN p_NotesMarkdown TEXT, IN p_ReleaseDate DATETIME, IN p_IsPublished BOOLEAN)
BEGIN
    INSERT INTO ReleaseNotes (ProductId, Version, NotesMarkdown, ReleaseDate, IsPublished) VALUES (p_ProductId, p_Version, p_NotesMarkdown, p_ReleaseDate, p_IsPublished);
    SELECT LAST_INSERT_ID();
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_ReleaseNote_Delete`;
DELIMITER ;;
CREATE PROCEDURE `sp_ReleaseNote_Delete`(IN p_Id INT)
BEGIN DELETE FROM ReleaseNotes WHERE Id = p_Id; END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_ReleaseNote_GetAll`;
DELIMITER ;;
CREATE PROCEDURE `sp_ReleaseNote_GetAll`(IN p_PageNumber INT, IN p_PageSize INT, IN p_SearchQuery VARCHAR(255))
BEGIN
    DECLARE v_offset INT;
    DECLARE where_clause TEXT;
    SET v_offset = (p_PageNumber - 1) * p_PageSize;
    IF p_SearchQuery IS NULL OR p_SearchQuery = '' THEN
        SET where_clause = 'WHERE 1=1';
    ELSE
        SET where_clause = CONCAT(
            'WHERE rn.Version LIKE ''%', p_SearchQuery, '%'' ',
            'OR rn.NotesMarkdown LIKE ''%', p_SearchQuery, '%'' ',
            'OR p.Name LIKE ''%', p_SearchQuery, '%'''
        );
    END IF;
    SET @count_sql = CONCAT(
        'SELECT COUNT(rn.Id) FROM ReleaseNotes rn ',
        'LEFT JOIN Products p ON rn.ProductId = p.Id ',
        where_clause
    );
    PREPARE stmt1 FROM @count_sql;
    EXECUTE stmt1;
    DEALLOCATE PREPARE stmt1;
    SET @data_sql = CONCAT(
        'SELECT rn.* FROM ReleaseNotes rn ',
        'LEFT JOIN Products p ON rn.ProductId = p.Id ',
        where_clause,
        ' ORDER BY rn.ReleaseDate DESC LIMIT ', p_PageSize, ' OFFSET ', v_offset
    );
    PREPARE stmt2 FROM @data_sql;
    EXECUTE stmt2;
    DEALLOCATE PREPARE stmt2;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_ReleaseNote_GetAll_Public`;
DELIMITER ;;
CREATE PROCEDURE `sp_ReleaseNote_GetAll_Public`()
BEGIN
    SELECT * FROM ReleaseNotes WHERE IsPublished = TRUE ORDER BY ReleaseDate DESC;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_ReleaseNote_GetById`;
DELIMITER ;;
CREATE PROCEDURE `sp_ReleaseNote_GetById`(IN p_Id INT)
BEGIN SELECT * FROM ReleaseNotes WHERE Id = p_Id; END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_ReleaseNote_GetPublishedByProductId`;
DELIMITER ;;
CREATE PROCEDURE `sp_ReleaseNote_GetPublishedByProductId`(IN p_ProductId INT)
BEGIN
    SELECT * FROM ReleaseNotes 
    WHERE ProductId = p_ProductId AND IsPublished = TRUE 
    ORDER BY ReleaseDate DESC;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_ReleaseNote_Update`;
DELIMITER ;;
CREATE PROCEDURE `sp_ReleaseNote_Update`(IN p_Id INT, IN p_ProductId INT, IN p_Version VARCHAR(50), IN p_NotesMarkdown TEXT, IN p_ReleaseDate DATETIME, IN p_IsPublished BOOLEAN)
BEGIN
    UPDATE ReleaseNotes SET ProductId = p_ProductId, Version = p_Version, NotesMarkdown = p_NotesMarkdown, ReleaseDate = p_ReleaseDate, IsPublished = p_IsPublished, ModifiedDate = NOW() WHERE Id = p_Id;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_Testimonial_Create`;
DELIMITER ;;
CREATE PROCEDURE `sp_Testimonial_Create`(IN p_ProductId INT, IN p_CustomerName VARCHAR(255), IN p_Quote TEXT, IN p_IsFeatured BOOLEAN)
BEGIN
    INSERT INTO Testimonials (ProductId, CustomerName, Quote, IsFeatured) VALUES (p_ProductId, p_CustomerName, p_Quote, p_IsFeatured);
    SELECT LAST_INSERT_ID();
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_Testimonial_Delete`;
DELIMITER ;;
CREATE PROCEDURE `sp_Testimonial_Delete`(IN p_Id INT)
BEGIN DELETE FROM Testimonials WHERE Id = p_Id; END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_Testimonial_GetAll`;
DELIMITER ;;
CREATE PROCEDURE `sp_Testimonial_GetAll`(IN p_PageNumber INT, IN p_PageSize INT, IN p_SearchQuery VARCHAR(255))
BEGIN
    DECLARE v_offset INT;
    DECLARE search_condition TEXT;
    
    SET v_offset = (p_PageNumber - 1) * p_PageSize;
    SET search_condition = IF(p_SearchQuery IS NULL OR p_SearchQuery = '', 
        '1=1', 
        CONCAT('CustomerName LIKE ''%', p_SearchQuery, '%'' OR Quote LIKE ''%', p_SearchQuery, '%''')
    );
    SET @count_sql = CONCAT('SELECT COUNT(*) FROM Testimonials WHERE ', search_condition);
    PREPARE stmt1 FROM @count_sql;
    EXECUTE stmt1;
    DEALLOCATE PREPARE stmt1;
    SET @data_sql = CONCAT('SELECT * FROM Testimonials WHERE ', search_condition, ' ORDER BY CustomerName ASC LIMIT ', p_PageSize, ' OFFSET ', v_offset);
    PREPARE stmt2 FROM @data_sql;
    EXECUTE stmt2;
    DEALLOCATE PREPARE stmt2;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_Testimonial_GetById`;
DELIMITER ;;
CREATE PROCEDURE `sp_Testimonial_GetById`(IN p_Id INT)
BEGIN SELECT * FROM Testimonials WHERE Id = p_Id; END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_Testimonial_GetFeatured`;
DELIMITER ;;
CREATE PROCEDURE `sp_Testimonial_GetFeatured`()
BEGIN
    SELECT * FROM Testimonials WHERE IsFeatured = TRUE;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_Testimonial_Update`;
DELIMITER ;;
CREATE PROCEDURE `sp_Testimonial_Update`(IN p_Id INT, IN p_ProductId INT, IN p_CustomerName VARCHAR(255), IN p_Quote TEXT, IN p_IsFeatured BOOLEAN)
BEGIN
    UPDATE Testimonials SET ProductId = p_ProductId, CustomerName = p_CustomerName, Quote = p_Quote, IsFeatured = p_IsFeatured, ModifiedDate = NOW() WHERE Id = p_Id;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_User_Create`;
DELIMITER ;;
CREATE PROCEDURE `sp_User_Create`(IN p_Username VARCHAR(255), IN p_PasswordHash VARCHAR(255), IN p_Role VARCHAR(50))
BEGIN
    INSERT INTO Users (Username, PasswordHash, Role) VALUES (p_Username, p_PasswordHash, p_Role);
    SELECT LAST_INSERT_ID();
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_User_Delete`;
DELIMITER ;;
CREATE PROCEDURE `sp_User_Delete`(IN p_Id INT)
BEGIN
    DECLARE user_role VARCHAR(50);
    DECLARE admin_count INT;
    
    SELECT Role INTO user_role FROM Users WHERE Id = p_Id;
    IF user_role = 'Admin' THEN
        SELECT COUNT(*) INTO admin_count FROM Users WHERE Role = 'Admin';
        IF admin_count <= 1 THEN
            SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Cannot delete the last admin user.';
        END IF;
    END IF;
    DELETE FROM Users WHERE Id = p_Id;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_User_GetAll`;
DELIMITER ;;
CREATE PROCEDURE `sp_User_GetAll`(IN p_PageNumber INT, IN p_PageSize INT, IN p_SearchQuery VARCHAR(255))
BEGIN
    DECLARE v_offset INT;
    DECLARE search_condition TEXT;
    
    SET v_offset = (p_PageNumber - 1) * p_PageSize;
    SET search_condition = IF(p_SearchQuery IS NULL OR p_SearchQuery = '', 
        '1=1', 
        CONCAT('Username LIKE ''%', p_SearchQuery, '%'' OR Role LIKE ''%', p_SearchQuery, '%''')
    );
    SET @count_sql = CONCAT('SELECT COUNT(*) FROM Users WHERE ', search_condition);
    PREPARE stmt1 FROM @count_sql;
    EXECUTE stmt1;
    DEALLOCATE PREPARE stmt1;
    SET @data_sql = CONCAT('SELECT Id, Username, Role, CreatedDate, ModifiedDate FROM Users WHERE ', search_condition, ' ORDER BY Username ASC LIMIT ', p_PageSize, ' OFFSET ', v_offset);
    PREPARE stmt2 FROM @data_sql;
    EXECUTE stmt2;
    DEALLOCATE PREPARE stmt2;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_User_GetById`;
DELIMITER ;;
CREATE PROCEDURE `sp_User_GetById`(IN p_Id INT)
BEGIN
    SELECT * FROM Users WHERE Id = p_Id;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_User_GetByUsername`;
DELIMITER ;;
CREATE PROCEDURE `sp_User_GetByUsername`(IN p_Username VARCHAR(255))
BEGIN
    SELECT * FROM Users WHERE Username = p_Username;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_User_Update`;
DELIMITER ;;
CREATE PROCEDURE `sp_User_Update`(IN p_Id INT, IN p_Username VARCHAR(255), IN p_Role VARCHAR(50))
BEGIN
    UPDATE Users SET Username = p_Username, Role = p_Role, ModifiedDate = NOW() WHERE Id = p_Id;
END ;;
DELIMITER ;
DROP PROCEDURE IF EXISTS `sp_User_UpdatePasswordHash`;
DELIMITER ;;
CREATE PROCEDURE `sp_User_UpdatePasswordHash`(IN p_Id INT, IN p_PasswordHash VARCHAR(255))
BEGIN
    UPDATE Users SET PasswordHash = p_PasswordHash, ModifiedDate = NOW() WHERE Id = p_Id;
END ;;
DELIMITER ;